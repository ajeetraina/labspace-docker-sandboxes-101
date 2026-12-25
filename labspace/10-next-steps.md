# Clean up and next steps

## Clean up

Remove the environment's sandbox — `sbx env rm` also deletes any secrets the file
provisioned:

```bash no-run-button
sbx env rm --force
```

Then the two sandboxes you made by hand:

```bash no-run-button
sbx rm --force claude-project codex-project
```

```bash no-run-button
sbx ls
```

The page you made in lesson 3 is still there. Keep it, or delete it:

```bash no-run-button
rm -f hello.html
```

Your project folder is untouched — removing a sandbox never removes the files you
mounted into it.

## Optional: driving sandboxes from apps

Everything so far used the `sbx` CLI — the foundation, but not the only way in.

**From the desktop.** If you use Docker Desktop, the `docker sandbox` subcommand
surfaces the same box, guard, and pretend key inside an app you already have open.

**From your own code.** A sandbox is a resource your application can create, drive,
and tear down. That's what lets you build a product that runs *user-supplied* or
*agent-generated* code safely — a coding assistant that executes what it writes, a
CI step that runs an agent on a PR in a disposable box, a platform where each
customer's agent gets its own kernel, proxy, and keys. See the **Sandboxes API and
SDK** in the docs.

## 🎉 You finished Docker Sandboxes 101

✅ You can now:

- explain the **box / guard / pretend key** model and *why* an agent needs
  a boundary a container doesn't give;
- `login` → `secret set` → `run` an agent in a real sandbox;
- show that two sandboxes **can't talk to each other** by default, and open one
  path between them;
- let an agent make a web page, and serve it from one box to another;
- control what it can reach with a **network rule**, and see the **proxy** swap a
  placeholder for a key;
- capture the environment in **`sbxenv.yaml`** and reproduce it with `sbx env run`;
- open a sandbox from your terminal or editor with **SSH**.

## Where to go next

- **[Docker Sandboxes 201](https://github.com/ajeetraina/labspace-docker-sandboxes-201):**
  the agent made a page but couldn't see it. Give it a browser with a Playwright kit, then
  write that kit yourself, line by line.
- **[Docker Sandboxes 301](https://github.com/ajeetraina/labspace-docker-sandboxes-301):**
  share the Playwright kit with your team and run the tests in Docker's cloud.

Official docs: [docs.docker.com/ai/sandboxes](https://docs.docker.com/ai/sandboxes/).

🎉 Well done! Press **Ctrl+C** in the terminal where you ran `start-labspace.sh` to
stop the Labspace.
