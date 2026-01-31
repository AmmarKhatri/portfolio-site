"use client";

import { GitCommit, GitBranch } from "lucide-react";

interface Commit {
  repo: string;
  branch: string;
  message: string;
  date: string;
  hash: string;
}

const commits: Commit[] = [
  {
    repo: "StitchCraft",
    branch: "main",
    message: "feat: show tailor booking status too alongside fabric purchase ...",
    date: "Jan 2",
    hash: "33849d3",
  },
  {
    repo: "FlowLance-BE",
    branch: "main",
    message: "doc: Update README",
    date: "Dec 10",
    hash: "00d6c0e",
  },
  {
    repo: "SecureChat",
    branch: "main",
    message: "Include missing file extension in verify_transcript file",
    date: "Nov 17",
    hash: "85991cc",
  },
];

export default function LatestCommits() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-xl font-bold text-foreground mb-6">Latest Commits</h2>
        <div className="space-y-4">
          {commits.map((commit, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
                    <GitCommit className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-foreground">
                        {commit.repo}
                      </span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-secondary rounded-full text-muted-foreground">
                        <GitBranch className="w-3 h-3" />
                        {commit.branch}
                      </span>
                    </div>
                    <p className="text-sm text-teal italic">&quot;{commit.message}&quot;</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">{commit.date}</div>
                  <div className="text-xs text-teal font-mono">{commit.hash}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
