import { canonicalKnowledge } from "../index";

export interface RetrievalDocument {
  id: string;
  type: string;
  text: string;
  visibility: "public" | "unlisted" | "private";
}

function verifiedText(fact: { status: string; visibility: string; value?: string } | undefined): string | undefined {
  if (!fact || fact.visibility !== "public" || fact.status !== "verified" || !fact.value) return undefined;
  return fact.value;
}

/**
 * Future RAG chunks. Unused in Stage 5.
 * Only verified public text is included.
 */
export function getRetrievalDocuments(): RetrievalDocument[] {
  const profileStatus = verifiedText(canonicalKnowledge.profile.status);
  return [
    ...(profileStatus
      ? [
          {
            id: "profile",
            type: "profile",
            text: profileStatus,
            visibility: "public" as const,
          },
        ]
      : []),
    ...canonicalKnowledge.projects
      .filter((project) => project.visibility === "public")
      .flatMap((project) => {
        const name = verifiedText(project.displayName);
        const summary = verifiedText(project.summary);
        const text = [name, summary].filter(Boolean).join(" — ");
        if (!text) return [];
        return [
          {
            id: project.id,
            type: "project",
            text,
            visibility: project.visibility,
          },
        ];
      }),
  ];
}
