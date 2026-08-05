"use client";

import { LogOut, Mail, Palette, User } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { userProfile } from "@/lib/mock-data";

export function ProfileView() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <section className="rounded-brand border border-border bg-card p-7 shadow-card">
        <Image
          src={userProfile.avatarUrl}
          alt={`${userProfile.name} avatar`}
          width={112}
          height={112}
          className="h-28 w-28 rounded-full border border-primary/25 object-cover"
        />
        <h1 className="mt-6 font-sans text-3xl font-semibold">{userProfile.name}</h1>
        <p className="mt-2 flex items-center gap-2 text-secondary">
          <Mail className="h-4 w-4 text-primary" /> {userProfile.email}
        </p>
        <Button variant="secondary" className="mt-8 w-full">
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      </section>

      <section className="rounded-brand border border-border bg-surface p-7">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/12 text-primary">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-sans text-2xl font-semibold">Preferences</h2>
            <p className="text-sm text-secondary">Personalization signals for future recommendations.</p>
          </div>
        </div>

        <div className="mt-8 space-y-8">
          <PreferenceBlock title="Favorite Languages" values={userProfile.favoriteLanguages} />
          <PreferenceBlock title="Favorite Genres" values={userProfile.favoriteGenres} />
          <div>
            <h3 className="font-sans text-lg font-semibold">Theme</h3>
            <div className="mt-3 flex items-center justify-between rounded-brand border border-border bg-card p-4">
              <span className="flex items-center gap-2 text-secondary">
                <Palette className="h-4 w-4 text-primary" /> {userProfile.theme}
              </span>
              <span className="rounded-full bg-primary/12 px-3 py-1 text-xs font-bold text-primary">Active</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PreferenceBlock({ title, values }: { title: string; values: string[] }) {
  return (
    <div>
      <h3 className="font-sans text-lg font-semibold">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {values.map((value) => (
          <span key={value} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-white/78">
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}
