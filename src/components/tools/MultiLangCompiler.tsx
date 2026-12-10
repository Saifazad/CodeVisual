"use client";

import React from "react";
import { OnlineCompilerIDE } from "@/components/compiler/OnlineCompilerIDE";

export function MultiLangCompiler() {
  return <OnlineCompilerIDE initialLang="python" routeBase="/tools" />;
}
