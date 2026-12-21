"use client";
import { appConfig } from "@/config";

export function Footer() {
  return (
    <footer className="container py-4 text-center text-sm text-muted-foreground mt-10">
      <div className="my-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <a href="https://imkka.cn" className="text-primary">极客探索栈 · imkka.cn</a>
        <a href="https://hexkk.com" className="text-primary">hexkk.com</a>
        <a href="https://github.com/imkkaCN" className="text-primary">GitHub @imkkaCN</a>
      </div>
      <span>
        © {new Date().getFullYear()} <a href="https://icon.imkka.cn">{appConfig.appName}</a>
        {" · "}基于开源项目{" "}
        <a href="https://github.com/seadfeng/favicon-downloader">seadfeng/favicon-downloader</a>
        {" "}(MIT License) 二次开发
      </span>
    </footer>
  );
}
