"""Routes ASI:One messages between the five-question interview and the branch coach."""

from __future__ import annotations

from coach import COACH_START_COMMANDS, CoachStore
from fetch_interview import InterviewStore, PUBLIC_REPO, strip_mentions

HELP_TEXT = (
    "Send one public GitHub repository URL to get five Nebius-generated, source-verified interview questions, "
    "or send \"coach\" to practice the session-expiry branch from this prototype's server.py."
)


class AgentRouter:
    def __init__(self, interviews=None, coach=None):
        self.interviews = interviews or InterviewStore()
        self.coach = coach or CoachStore()

    def handle(self, sender: str, message: str) -> str:
        clean = strip_mentions(message)
        command = clean.lower().strip(" .!")
        if self.coach.has_session(sender) and not PUBLIC_REPO.search(clean):
            return self.coach.handle(sender, clean)
        if command in COACH_START_COMMANDS:
            self.interviews.clear(sender)
            return self.coach.start(sender)
        if PUBLIC_REPO.search(clean):
            self.coach.clear(sender)
            return self.interviews.handle(sender, message)
        if self.interviews.has_session(sender):
            return self.interviews.handle(sender, message)
        return HELP_TEXT
