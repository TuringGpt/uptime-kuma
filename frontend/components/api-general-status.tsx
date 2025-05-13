"use client";
import { useState } from "react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { routes } from "@/lib/routes";
import { ResponseTimeChart } from "./response-time-chart";

export default function ApiGeneralStatus() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {routes.map((route) => (
        <Collapsible key={route} open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger>{route}</CollapsibleTrigger>
          <CollapsibleContent>
            <ResponseTimeChart route={route} />
          </CollapsibleContent>
        </Collapsible>
      ))}
    </>
  );
}
