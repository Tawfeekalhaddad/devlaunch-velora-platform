import React from "react";
import { createSessionPayload } from "../../shared/src/firebase";

export default function MobileDashboard() {
  const session = createSessionPayload("uid_101", "tawfik@devlaunch.ai");
  return `VELORA Mobile Active — ${session.email} (${session.plan})`;
}
