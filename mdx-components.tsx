import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => (
      <h1
        className="font-serif text-3xl font-normal tracking-tight text-ghost md:text-4xl"
        {...props}
      />
    ),
    h2: (props) => (
      <h2
        className="mt-10 font-serif text-2xl font-normal tracking-tight text-ghost"
        {...props}
      />
    ),
    p: (props) => (
      <p
        className="mt-4 text-sm leading-relaxed text-ghost/75 md:text-base"
        {...props}
      />
    ),
    a: (props) => (
      <a
        className="text-volt underline decoration-volt/40 underline-offset-4 transition-colors hover:decoration-volt"
        {...props}
      />
    ),
    ul: (props) => (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ghost/80" {...props} />
    ),
    ...components,
  };
}
