# Likes setup (Firebase Firestore, free Spark plan, no card needed)

1. https://console.firebase.google.com → **Add project** (disable Analytics).
2. **Build → Firestore Database → Create database** → production mode → pick a
   region (e.g. `australia-southeast1`/`australia-southeast2`).
3. **Rules** tab → paste `firebase/firestore.rules` → **Publish**.
4. **Project settings (gear) → General → Your apps → Web (`</>`)** → register
   an app. Copy `projectId` and `apiKey` into `utils/firebaseConfig.ts`.
5. **Google Cloud console → APIs & Services → Credentials → the Browser key**:
   under *Application restrictions* choose **Websites** and add your domain(s)
   (and `http://localhost:3000/*` for dev). Under *API restrictions* allow only
   **Cloud Firestore API**.
   (Done for project `move-mate-likes`: key limited to Cloud Firestore API and
   movematerelocations.co.nz, www, localhost:3000/3055.)
   Note: Firestore data requests are authorised by `firestore.rules`, not by
   the key restrictions (verified: a request with a foreign Referer still
   succeeds). The rules are the real protection; the key restrictions just
   stop the key being reused for other Google APIs.
6. Commit + push; GitHub Actions redeploys.

## Managing counts
Firebase console → Firestore → `likes` collection. Each doc id is a post id,
field `likes` is the count. Edit or delete there to fix/reset (console access
bypasses the rules).

## Usage
```tsx
import { LikeButton } from "@/shared/components/likeButton";
<LikeButton postId="albany-to-hamilton-3-bedroom" />
```
Post ids: lowercase letters, digits and hyphens, max 80 chars.
