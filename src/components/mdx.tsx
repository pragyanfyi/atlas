import { Step, Steps } from "fumadocs-ui/components/steps";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import {
  HelpsToKnow,
  Rule,
  UnderTheHood,
  WhatThisReplaced,
} from "@/components/blocks";
import { Diagram } from "@/components/diagram";
import { RepoCard } from "@/components/repo-card";

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Diagram,
    HelpsToKnow,
    RepoCard,
    Rule,
    Step,
    Steps,
    UnderTheHood,
    WhatThisReplaced,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
