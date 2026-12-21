import { useState } from "react";
import { SmilePlus, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

const isLoggedIn = false;

export default function PostInteractionBar({ likeCount = 0, postTitle = "" }) {
  const [copied, setCopied] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertAction, setAlertAction] = useState("");
  const [comment, setComment] = useState("");

  const url = typeof window !== "undefined" ? window.location.href : "";

  function handleCopy() {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleShare(platform) {
    const encoded = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(postTitle);
    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encoded}&title=${encodedTitle}`,
      twitter: `https://twitter.com/intent/tweet?url=${encoded}&text=${encodedTitle}`,
    };
    window.open(links[platform], "_blank", "noopener,noreferrer");
  }

  function handleLike() {
    if (!isLoggedIn) {
      setAlertAction("like");
      setAlertOpen(true);
    }
  }

  function handleCommentSubmit() {
    if (!isLoggedIn) {
      setAlertAction("comment");
      setAlertOpen(true);
    }
  }

  return (
    <>
      <div className="mt-8 flex items-center justify-between rounded-xl bg-green-200/60 px-4 py-3">
        <Button
          variant="accent-outline"
          onClick={handleLike}
          className="rounded-full px-4 py-2 h-auto gap-2"
        >
          <SmilePlus className="size-4" />
          <span>{likeCount}</span>
        </Button>

        <div className="flex items-center gap-2">
          <Button
            variant="accent-outline"
            onClick={handleCopy}
            className="rounded-full px-4 py-2 h-auto gap-1.5"
          >
            {copied ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
            <span>{copied ? "Copied!" : "Copy"}</span>
          </Button>

          <Button
            variant="accent-outline"
            size="icon-lg"
            onClick={() => handleShare("facebook")}
            aria-label="Share on Facebook"
            className="rounded-full font-bold"
          >
            f
          </Button>

          <Button
            variant="accent-outline"
            size="icon-lg"
            onClick={() => handleShare("linkedin")}
            aria-label="Share on LinkedIn"
            className="rounded-full text-xs font-bold"
          >
            in
          </Button>

          <Button
            variant="accent-outline"
            size="icon-lg"
            onClick={() => handleShare("twitter")}
            aria-label="Share on X (Twitter)"
            className="rounded-full"
          >
            𝕏
          </Button>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="mb-3 text-lg font-semibold text-red-400">Comment</h3>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What are your thoughts?"
          rows={3}
          className="w-full resize-none rounded-xl border border-green-200 bg-white px-4 py-3 text-sm text-red-400 placeholder:text-red-300 focus:outline-none focus:ring-2 focus:ring-accent-100"
        />
        <div className="mt-3 flex justify-end">
          <Button
            variant="accent"
            onClick={handleCommentSubmit}
            className="rounded-full px-6"
          >
            Send
          </Button>
        </div>
      </div>

      <AlertDialog open={alertOpen} onOpenChange={setAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Login Required</AlertDialogTitle>
            <AlertDialogDescription>
              You need to be logged in to{" "}
              {alertAction === "like" ? "like this post" : "leave a comment"}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              variant="accent"
              onClick={() => setAlertOpen(false)}
            >
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
