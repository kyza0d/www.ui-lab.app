"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-background-700 py-8 px-8">
      <div>
        <div className="grid grid-cols-3 gap-8 mb-8">
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground-50">Components</p>
            <ul className="space-y-2">
              <li>
                <Link href="/components" className="text-sm text-foreground-400 hover:text-foreground-300">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/components" className="text-sm text-foreground-400 hover:text-foreground-300">
                  All Components
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground-50">Docs</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-foreground-400 hover:text-foreground-300">
                  Installation
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-foreground-400 hover:text-foreground-300">
                  Theming
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground-50">Links</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-foreground-400 hover:text-foreground-300">
                  Github
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-foreground-400 hover:text-foreground-300">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background-700 pt-6 flex items-center justify-between">
          <p className="text-sm text-foreground-500">
            © 2024 UI Lab. all rights reserved.
          </p>
          <p className="text-sm text-foreground-500">
            Built with care
          </p>
        </div>
      </div>
    </footer>
  );
}
