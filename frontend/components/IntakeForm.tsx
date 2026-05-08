"use client";

import HomePage from "../app/page";

// IntakeForm is a re-export of the App Router page component so it can be
// dropped into other layouts (e.g. modal, embedded widget) without
// duplicating the field state machinery. Refactor into a standalone
// component once a second mounting site actually appears.
export const IntakeForm = HomePage;

export default IntakeForm;
