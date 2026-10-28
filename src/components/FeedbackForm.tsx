import { useState } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFeedback, feedbackTypeLabels, type FeedbackType } from "@/store/feedback";
import { supabase } from "@/integrations/supabase/client";

export function FeedbackForm() {
  const addFeedback = useFeedback((s) => s.addFeedback);
  const [type, setType] = useState<FeedbackType>("suggestion");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const remaining = 1000 - message.length;
  const messageValid = message.trim().length >= 10 && message.length <= 1000;
  const emailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageValid) {
      toast.error("Please write at least 10 characters.");
      return;
    }
    if (!emailValid) {
      toast.error("Please enter a valid email or leave it blank.");
      return;
    }
    setSubmitting(true);
    const entry = {
      type,
      name: name.trim() || undefined,
      email: email.trim() || undefined,
      message: message.trim(),
    };
    const { data: auth } = await supabase.auth.getUser();
    const { error } = await supabase.from("feedback").insert({
      type: entry.type,
      name: entry.name ?? null,
      email: entry.email ?? null,
      message: entry.message,
      user_id: auth.user?.id ?? null,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Couldn't send feedback. Please try again.");
      return;
    }
    addFeedback(entry);
    toast.success("Thanks! Your feedback was sent.");
    setMessage("");
    setName("");
    setEmail("");
    setType("suggestion");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-5 lg:p-6 shadow-card space-y-4"
    >
      <div className="space-y-1.5">
        <Label htmlFor="fb-type">Type</Label>
        <Select value={type} onValueChange={(v) => setType(v as FeedbackType)}>
          <SelectTrigger id="fb-type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(feedbackTypeLabels) as FeedbackType[]).map((k) => (
              <SelectItem key={k} value={k}>
                {feedbackTypeLabels[k]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="fb-name">
            Name <span className="text-muted-foreground font-normal">(optional)</span>
          </Label>
          <Input
            id="fb-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            placeholder="Your name"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="fb-email">
            Email <span className="text-muted-foreground font-normal">(optional)</span>
          </Label>
          <Input
            id="fb-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={120}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="fb-message">Message</Label>
        <Textarea
          id="fb-message"
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, 1000))}
          placeholder="Share your thoughts, report a bug, or request a new topic…"
          className="min-h-32 resize-y"
          required
        />
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Minimum 10 characters</span>
          <span className={remaining < 50 ? "text-warning" : ""}>{remaining} left</span>
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={submitting || !messageValid}>
          <Send className="size-4" />
          Send feedback
        </Button>
      </div>
    </form>
  );
}
