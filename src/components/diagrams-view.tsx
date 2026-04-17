"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mermaid } from "@/components/mermaid";
import { diagrams } from "@/data/diagrams";

export function DiagramsView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AWS Architecture Diagrams</h1>
        <p className="text-sm text-muted-foreground">
          Sơ đồ tham chiếu các kiến trúc kinh điển trong kỳ thi SAA-C03, dựng bằng
          Mermaid. Click hoặc kéo để xem chi tiết.
        </p>
      </div>
      <div className="space-y-8">
        {diagrams.map((d) => (
          <Card key={d.slug} id={d.slug}>
            <CardHeader>
              <CardTitle>{d.title}</CardTitle>
              <CardDescription>{d.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Mermaid id={d.slug} chart={d.chart} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
