# Control what your sandbox can reach

Every sandbox starts with a network policy: rules that decide which hosts the
agent can reach. You own the rules. The agent can't see or change them.

## Open a door, on purpose

Say you want the agent to test a website, `example.com`. The Balanced policy opens common
developer services, such as npm, where Playwright comes from. It doesn't open any website.
Try it:

```bash no-run-button
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' https://example.com
```

**`403`**. The proxy blocked it. Now *you* open the door, for this one sandbox:

```bash no-run-button
sbx policy allow network --sandbox claude-project example.com
```

```bash no-run-button
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' https://example.com
```

**`200`**. **You** added that site, not the agent. The agent couldn't have opened the door
itself. Look at your rule:

```bash no-run-button
sbx policy ls claude-project --wide | grep -E 'RESOURCES|example.com'
```

> ⚠️ Deny always beats allow. And `example.com` does **not** match
> `api.example.com`. Wildcards (`*.example.com`) and the root are separate rules.
> Be explicit. Review what's allowed with `sbx policy ls` and what actually
> happened with `sbx policy log`.

Close the door again:

```bash no-run-button
sbx policy rm network --force --sandbox claude-project --resource example.com
```

In 201 a kit brings this rule with it, so nobody has to type it.

----

You changed what the box can reach, without touching the box itself. Next:
meet the proxy that applies these rules. →
