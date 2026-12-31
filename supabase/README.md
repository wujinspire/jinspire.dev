# Jinspire subscriptions

Open [private.subscribers](https://supabase.com/dashboard/project/kevhqfezggszlrqwgeto/editor/17667?schema=private)
in the Supabase Table Editor to view or export the list. The first signup records the
normalized address, page language and time. Repeat submissions leave the row unchanged.

The site collects addresses only. It does not verify mailbox ownership or send email.
Keep database credentials out of the site. The form uses the project's publishable key
and calls `public.subscribe` without read access to the list.
