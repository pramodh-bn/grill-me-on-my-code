import json
import threading
import unittest
from http.server import ThreadingHTTPServer
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import server
from grill import GateError


REPO = 'https://github.com/example/public'
COMMIT = 'a' * 40
SOURCE = 'TIMEOUT = 12\n'
ITEM = {'id': 'F1', 'question': 'What timeout?', 'path': 'app/config.py', 'line': 1,
        'value': '12', 'citation': f'https://github.com/example/public/blob/{COMMIT}/app/config.py#L1'}
RESULT = {'commit': COMMIT, 'partial_scan': False, 'seconds': {'total': .5}, 'questions': [ITEM] * 5}


class ServerTests(unittest.TestCase):
    def setUp(self):
        with server._lock:
            server._sessions.clear()

    def test_start_hides_values_and_grade_rechecks_pinned_source(self):
        # Use five distinct IDs, since the actual generator guarantees uniqueness.
        result = {**RESULT, 'questions': [{**ITEM, 'id': f'F{i}'} for i in range(5)],
                  'model_run': {'provider': 'Nebius Token Factory', 'model': 'served/model',
                                'latencyMs': 99, 'completionTokens': 17}}
        with patch.object(server, 'run_with_evidence', return_value=(result, {'app/config.py': SOURCE})), \
             patch.object(server, 'fetch_sources', return_value=(COMMIT, {'app/config.py': SOURCE}, False)) as fetch:
            session = server.start_interview({'repoUrl': REPO, 'lens': 'general', 'questionCount': 5})
            self.assertNotIn('"value"', json.dumps(session))
            self.assertNotIn('TIMEOUT = 12', json.dumps(session))
            self.assertEqual(session['modelRun']['model'], 'served/model')
            scored = server.grade_interview(session['sessionId'], {'answers': [{'questionId': 'F0', 'text': '12 seconds'}]})
            self.assertEqual((scored['surfaced'], scored['asked'], scored['score']), (1, 5, .2))
            self.assertEqual(scored['details'][0]['citation']['url'], ITEM['citation'])
            fetch.assert_called_once_with('example', 'public', pinned_commit=COMMIT)

    def test_changed_evidence_refuses_all_scores(self):
        result = {**RESULT, 'questions': [{**ITEM, 'id': f'F{i}'} for i in range(5)]}
        with patch.object(server, 'run_with_evidence', return_value=(result, {'app/config.py': SOURCE})), \
             patch.object(server, 'fetch_sources', return_value=(COMMIT, {'app/config.py': 'TIMEOUT = 13\n'}, False)):
            session = server.start_interview({'repoUrl': REPO, 'lens': 'general', 'questionCount': 5})
            with self.assertRaises(GateError):
                server.grade_interview(session['sessionId'], {'answers': []})

    def test_invalid_lens_and_answer_id_rejected(self):
        with self.assertRaises(ValueError):
            server.start_interview({'repoUrl': REPO, 'lens': 'security', 'questionCount': 5})
        result = {**RESULT, 'questions': [{**ITEM, 'id': f'F{i}'} for i in range(5)]}
        with patch.object(server, 'run_with_evidence', return_value=(result, {'app/config.py': SOURCE})):
            session = server.start_interview({'repoUrl': REPO, 'lens': 'general', 'questionCount': 5})
        with self.assertRaises(ValueError):
            server.grade_interview(session['sessionId'], {'answers': [{'questionId': 'other', 'text': '12'}]})

    def test_http_start_hides_fact_value(self):
        result = {**RESULT, 'questions': [{**ITEM, 'id': f'F{i}'} for i in range(5)]}
        httpd = ThreadingHTTPServer(('127.0.0.1', 0), server.Handler)
        worker = threading.Thread(target=httpd.serve_forever, daemon=True)
        worker.start()
        try:
            payload = json.dumps({'repoUrl': REPO, 'lens': 'general', 'questionCount': 5}).encode()
            request = Request(f'http://127.0.0.1:{httpd.server_port}/api/interviews',
                              data=payload, headers={'Content-Type': 'application/json'})
            with patch.object(server, 'run_with_evidence', return_value=(result, {'app/config.py': SOURCE})):
                with urlopen(request) as response:
                    body = response.read().decode()
            self.assertNotIn('"value"', body)
            self.assertEqual(len(json.loads(body)['questions']), 5)
        finally:
            httpd.shutdown()
            httpd.server_close()
            worker.join(timeout=1)


if __name__ == '__main__':
    unittest.main()
