# Pre-work: get your bench ready

*⏱ About 2 hours · at home, about a week before the lab*

Your bench is everything you build with: your instance, your tools, Claude
Code and a private repo for your app. You set it up on this page, then read
what the customer has asked for. That way, you start building the moment
the lab begins.

<details><summary>ℹ️ Why are we doing this?</summary>

- **In real work:** people set up the bench before they build. That stops
  mistakes from leaking out, such as secrets, stray files or the wrong
  instance. Secrets are passwords, keys and tokens.
- **Why it matters:** your repo takes in only the files you name. A guard,
  a script that runs before each commit, checks it for secrets. You set
  them up once, and they protect every commit after that.
- **Your mindset:** a safety check you've never seen fail is a hope, not a
  check. Test it before you rely on it.

</details>

**Prefer to listen?** Each step has a 🔊 button beside its title that reads
the step aloud, using the best voice your computer has. To change the voice
or its speed, open **Setup**.

| Send your instructor | By when |
|---|---|
| Your GitHub user name. If you have no account yet, step 4 helps you make one | As soon as you can, and by the pre-session, the one-hour online session a week before. Your instructor needs it to invite you |
| "Done", or what's still missing from **Results**, the list at the end of this page | About a week before the lab |
| Anything that stops an install, such as a proxy, a certificate error or no admin rights | As soon as you hit it. If you can, two weeks before the workshop |

## Things you need before the lab

- **A ServiceNow instance.** Your instructor gives you an instance for
  the lab, where you're an admin. It comes with HR Service Delivery, its
  demo data and AI Agent Studio. Never use a production instance that real
  people work in.
- **A computer you can install software on.** <span data-show="os:mac">**On
  a Mac,** you need macOS 13 or later.</span> <span data-show="os:win">**On
  Windows,** you need local administrator rights, or Git for Windows
  already installed by your company's IT. Every terminal step runs in Git
  Bash, which comes with it, and the other tools won't work for the lab
  without it.</span> A Linux computer works too. If your
  company laptop blocks installs, tell your instructor two weeks before the
  lab.
- **A Claude plan that includes Claude Code.** A Max, Team or Enterprise
  plan works, and so does a Claude Console account. A Pro plan works too,
  but it's slower because it runs one sub-agent at a time. The free plan
  doesn't include Claude Code. On a Pro or Max plan, turn off model training
  first: in [claude.ai](https://claude.ai), click your name in the bottom
  left, then go to **Settings > Privacy**.<span data-show="surface:desktop" class="vnote">*Using
  the Code tab?* You still need a terminal for the ⌨️ steps: installing the
  kit, the checks and every password.</span>
- **A GitHub account.** You need one even if your company uses GitLab. A
  free personal account is best, and this page shows you how to make one.
  A company account also works if it can create private repos. Send your
  instructor your GitHub user name by the pre-session, a week before the
  lab. Then accept their invite to this guide.

You don't need to write code, know git's commands or have used the
ServiceNow SDK. Claude writes the code and runs git. You read and decide.

**New to any of these?** That's normal. Most people are new to at least
one. Two things help:

- Come to the pre-session a week before the lab. It walks through the
  things you need, and you can ask questions.
- Set **Detail level** to **Explain more** in the top bar. The guide then
  explains more as you go. You can change it any time.

## Part 1 — Your instance

### 1. Get your instance

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

You build and install the app on this instance. The guide puts its address
into every command and link, so you paste it once, here.

</details>

Your instructor gives you an instance for the lab, where you're an admin.
It comes with HR Service Delivery, its demo data and AI Agent Studio.

Save its admin password in your password manager. Note its address there
too.

Paste your instance's whole address below. Copy it from Cloud Labs, or from
your browser's address bar while your instance is open. It looks like
`https://dev123456.service-now.com`.

The guide shows your instance's name under the box.

<div data-value="instance"></div>

### 2. Check your instance

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

If a user, group or role is missing, checking now finds it while there's
still time to fix it, not on the morning of the workshop.

</details>

Check that your instance has what the lab needs: the demo data, the lab's
groups and users, and an ordinary HR fulfiller who can see HR cases.

Fulfillers are the people who work HR cases. They do not have admin rights,
so you will impersonate them to see their experience.

<details><summary>ℹ️ Why an ordinary fulfiller?</summary>

- **In real work:** the people who click Reroute to have a case routed
  again are HR agents, not admins.
- **Why it matters:** admin passes every access check, so a check done as
  admin proves nothing. Only an ordinary fulfiller shows whether the app's
  role, the HR access rules and the agent work for the people who'll use
  them. That's why you impersonate a fulfiller to see what they see.

</details>

Each check ends with a question. Answer **Yes** when you see what it
describes. An answer of **No** tells you what to do next.

1. 🌐 **Browser:** log in to your instance as `admin`. Use the admin password
   your instructor sent you.

   <div data-ask="m0-access" data-gate data-options="yes|no" data-labels="Yes, I'm logged in|No, I can't get in">

   **Are you able to access your instance and log in as admin?**

   </div>

   <div data-show="choice.m0-access:no">

   **If your instance is asleep:** an instance that has been idle goes to
   sleep. Its page then offers a wake-up link. Click the link and wait up to
   20 minutes for it to wake. Then log in and change your answer to
   **Yes, I'm logged in**.

   **If it won't open, or the password is rejected:** your instance may not be
   ready yet.

   ⛔ **Stop here until your instructor has fixed this.** Send your instructor
   this message.

   ```
   Lab: I can't log in to my instance. Instance: dev123456.service-now.com
   ```

   [Email it](mailto:?subject=Lab%3A%20I%20can%27t%20log%20in%20to%20my%20instance&body=Lab%3A%20I%20can%27t%20log%20in%20to%20my%20instance.%0AInstance%3A%20) Type their address in the To field.

   Meanwhile, you can continue to [Part 2](#part-2--your-tools) and set up your
   tools. You will return to finish these steps once this has been fixed by
   your instructor.

   </div>
2. Click **All** at the top left, and the filter navigator opens. It's the
   search box you use to go to any page on your instance by name.

   Type or copy this into the box under **All**, and press **Enter**:

   `sn_hr_core_case.list`

   A list view of HR cases should be displayed. A list view shows a table
   as rows, one row for each record.

   <div data-ask="m0-hr-cases" data-gate data-options="yes|no" data-labels="Yes, I see several|No">

   **Do you see multiple HR cases? (For example, HRC0000102)**

   </div>

   <div data-show="choice.m0-hr-cases:no">

   **If you don't see any HR cases:** your instance hasn't been prepared for
   the lab.

   ⛔ **Stop here until your instructor has fixed this.** Don't make the
   cases yourself. Send your instructor this message.

   ```
   Lab: my instance shows no HR cases. Instance: dev123456.service-now.com
   ```

   [Email it](mailto:?subject=Lab%3A%20my%20instance%20shows%20no%20HR%20cases&body=Lab%3A%20my%20instance%20shows%20no%20HR%20cases.%0AInstance%3A%20) Type their address in the To field.

   Meanwhile, you can continue to [Part 2](#part-2--your-tools) and set up
   your tools. You will return to finish these steps once this has been
   fixed by your instructor.

   </div>
3. Use the filter navigator again. Type or copy this into the box under
   **All**, and press **Enter**:

   `sn_hr_core_service.list`

   A list view of HR services should be displayed.

   <div data-ask="m0-hr-services" data-gate data-options="yes|no" data-labels="Yes, I see several|No">

   **Do you see a list of HR services?**

   </div>

   <div data-show="choice.m0-hr-services:no">

   **If you don't see any HR services:** your instance hasn't been prepared
   for the lab.

   ⛔ **Stop here until your instructor has fixed this.** Don't make the
   services yourself. Send your instructor this message.

   ```
   Lab: my instance shows no HR services. Instance: dev123456.service-now.com
   ```

   [Email it](mailto:?subject=Lab%3A%20my%20instance%20shows%20no%20HR%20services&body=Lab%3A%20my%20instance%20shows%20no%20HR%20services.%0AInstance%3A%20) Type their address in the To field.

   Meanwhile, you can continue to [Part 2](#part-2--your-tools) and set up
   your tools. You will return to finish these steps once this has been
   fixed by your instructor.

   </div>
4. Type or copy `sys_user_group.list` into your filter navigator the same
   way as you did before. This is the list of user groups.

   Click the 🔍 magnifying glass to the left of **Name**. Type `Lab` into the
   column's search box, and press **Enter**. That keeps only the rows that
   match.

   <div data-ask="m0-lab-groups" data-gate data-options="yes|no" data-labels="Yes, both|No">

   **Do you see both `Lab HR Team` and `Lab Locked Out`?**

   </div>

   <div data-show="choice.m0-lab-groups:no">

   **If one is missing:** your instance hasn't been prepared for the lab.

   ⛔ **Stop here until your instructor has fixed this.** Don't make the
   group yourself. Send your instructor this message.

   ```
   Lab: my instance is missing a Lab group. Instance: dev123456.service-now.com
   ```

   [Email it](mailto:?subject=Lab%3A%20my%20instance%20is%20missing%20a%20Lab%20group&body=Lab%3A%20my%20instance%20is%20missing%20a%20Lab%20group.%0AInstance%3A%20) Type their address in the To field.

   Meanwhile, you can continue to [Part 2](#part-2--your-tools) and set up
   your tools. You will return to finish these steps once this has been
   fixed by your instructor.

   </div>
5. Type or copy `sys_user.list` into your filter navigator. This is the list
   of users.

   Click the 🔍 magnifying glass to the left of **User ID**. Type `hr.router`
   into the column's search box, and press **Enter**.

   The `hr.router` user is the AI agent. It only has the roles an AI would
   need to use to align with the principle of least privilege.

   <div data-ask="m0-hr-router" data-gate data-options="yes|no" data-labels="Yes, it's listed|No">

   **Is `hr.router` listed?**

   </div>

   <div data-show="choice.m0-hr-router:no">

   **If it isn't listed:** your instance hasn't been prepared for the lab.

   ⛔ **Stop here until your instructor has fixed this.** Don't make the
   user yourself. Send your instructor this message.

   ```
   Lab: my instance has no hr.router user. Instance: dev123456.service-now.com
   ```

   [Email it](mailto:?subject=Lab%3A%20my%20instance%20has%20no%20hr.router%20user&body=Lab%3A%20my%20instance%20has%20no%20hr.router%20user.%0AInstance%3A%20) Type their address in the To field.

   Meanwhile, you can continue to [Part 2](#part-2--your-tools) and set up
   your tools. You will return to finish these steps once this has been
   fixed by your instructor.

   </div>
6. Search the same list for `hr.demo`. Click the 🔍 magnifying glass to the left
   of **User ID** again, replace the search with `hr.demo`, and press
   **Enter**.

   The `hr.demo` user is the ordinary HR fulfiller you will impersonate. It
   has no admin rights, and it is the user the lab checks everything with.
   It only has the roles and groups a fulfiller needs to work HR cases.

   <div data-ask="m0-hr-demo" data-gate data-options="yes|no" data-labels="Yes, it's listed|No">

   **Is `hr.demo` listed?**

   </div>

   <div data-show="choice.m0-hr-demo:no">

   **If it isn't listed:** your instance hasn't been prepared for the lab.

   ⛔ **Stop here until your instructor has prepared your instance.** Don't
   make the user yourself. Send your instructor this message.

   ```
   Lab: my instance has no hr.demo user. Instance: dev123456.service-now.com
   ```

   [Email it](mailto:?subject=Lab%3A%20my%20instance%20has%20no%20hr.demo%20user&body=Lab%3A%20my%20instance%20has%20no%20hr.demo%20user.%0AInstance%3A%20) Type their address in the To field.

   Meanwhile, you can continue to [Part 2](#part-2--your-tools) and set up
   your tools. You will return to finish these steps once this has been
   fixed by your instructor.

   </div>
7. Open `hr.demo` by clicking its **User ID** in the list. Then check two
   things at the bottom of the page.
   - **Roles:** scroll to the bottom of the page to see the related lists.
     A related list shows the records linked to the one you have open. Click
     the 🔍 magnifying glass to the left of **Role**. Search for
     `sn_hr_core.case_writer`, then for `sn_hr_le.case_writer`.

     <div data-ask="m0-demo-roles" data-options="yes|no" data-labels="Yes, both|No">

     **Are both of these present?**

     </div>

     <div data-show="choice.m0-demo-roles:no">

     **If one is missing:** click **Edit...** at the top right of the related
     list. In the **Collection** section, search for the role. Move it from
     the left list to the right, and click **Save**. Then change your answer
     to **Yes, both**. If you can't add it, tell your instructor.

     </div>
   - **Groups:** return to the related lists, then click into the **Groups**
     tab. Search for `Lab HR Team` the same way.

     <div data-ask="m0-demo-groups" data-options="yes|no" data-labels="Yes, it's listed|No">

     **Is `Lab HR Team` listed?**

     </div>

     <div data-show="choice.m0-demo-groups:no">

     **If it isn't listed:** click **Edit...** at the top right of the
     related list. In the **Collection** section, search for `Lab HR Team`.
     Move it from the left list to the right, and click **Save**. Then
     change your answer to **Yes, it's listed**. If you can't add it, tell
     your instructor.

     </div>
8. Impersonate `hr.demo` by clicking your avatar in the top right of the
   instance, then selecting 👁️ **Impersonate user**. In the dialog, search
   for `hr.demo`, click on their profile, then click **Impersonate User**.
   Close any welcome pop-up.
9. While impersonating `hr.demo`, use the filter navigator to open
   `sn_hr_core_case.list` again. This checks that `hr.demo`, and not only
   admin, has access to the HR case table.

   <div data-ask="m0-demo-cases" data-gate data-options="yes|no" data-labels="Yes, I see HR cases|No">

   **Do you see HR cases?**

   </div>

   <div data-show="choice.m0-demo-cases:no">

   **If the list is empty or you're refused:** click your avatar in the top
   right, then **End impersonation**. You're admin again.

   ⛔ **Stop here until your instructor has fixed this.** Don't give
   `hr.demo` any other role, and above all no admin role. It gets the app's
   own role later in the lab. Send your instructor this message.

   ```
   Lab: hr.demo sees no HR cases. Instance: dev123456.service-now.com
   ```

   [Email it](mailto:?subject=Lab%3A%20hr.demo%20sees%20no%20HR%20cases&body=Lab%3A%20hr.demo%20sees%20no%20HR%20cases.%0AInstance%3A%20) Type their address in the To field.

   Meanwhile, you can continue to [Part 2](#part-2--your-tools) and set up
   your tools. You will return to finish these steps once this has been
   fixed by your instructor.

   </div>
10. End impersonation. Click your avatar in the top right, then **End
   impersonation**. You're admin again.

## Part 2 — Your tools

**Tools at a glance:** these are the tools the lab uses, and why it needs
each one. You don't have to work out how to install any of them. The next
step walks you through each tool, one at a time. You'll also open a terminal
there, which is the window where you type commands.

| Tool | What it is | Why the lab needs it | Version |
|---|---|---|---|
| <span data-term="git">**Git**</span> | Git is a free program you install on your computer. It saves a history of every change in a folder, one snapshot at a time. Each snapshot is a commit. | Your app's repo, its guard, and a branch for every story all use git. Claude runs most git commands, and you read what they print. <span data-show="os:win">**On Windows:** Git for Windows also brings Git Bash, a Linux-style terminal, and you run every ⌨️ step in it. The lab's settings keep Claude in Git Bash too, where the safety rules apply.</span> | Any |
| **Node.js** | Node.js is a free program you install on your computer. It runs programs written in JavaScript, and it comes with `npm`, which downloads and installs more programs. | The ServiceNow SDK runs on it, and `npm` installs the SDK. `npm` also installs the code your app builds on, and runs your app's tests. The lab's settings script runs on Node.js too. | `v22.22` or later |
| **GitHub CLI** (`gh`) | GitHub CLI is a free program you install on your computer. You type its commands, which start with `gh`, in a terminal. GitHub is the website that keeps your app's code online. | It signs you in to GitHub, gets this guide and makes your app's private repo. It also lets the kit file your stories, milestones and pull requests. The kit is the lab's Claude Code plugin. | Any |
| **ServiceNow SDK** (`now-sdk`) | The ServiceNow SDK is a program you install on your computer with `npm`, and it gives you the `now-sdk` command. You use that command to build your app from files in a folder, then install the app on your ServiceNow instance. | It builds the HR Case Router, reads your instance and installs the app on it. | `4.8.0` or later |
| **Claude Code** (`claude`) | Claude Code is Claude working in your folders. You install it on your computer, then run it with the `claude` command in a terminal. It reads and writes files, and it runs commands for you. | It writes the app while you make the decisions. It has its own installer and doesn't need Node.js. | `2.1.228` or later |
| <span data-term="visual-studio-code-(vs-code)">**Visual Studio Code (VS Code)**</span> | Visual Studio Code (VS Code) is a free program you install on your computer. It's a separate window that opens the files in your folders. | You use it in the ✏️ steps to open and check the files Claude writes. | Any |

### 3. Install the tools

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Every later step runs one of these tools. If one is missing or too old,
those steps fail with errors that are hard to read. You check first, so you
install only what's missing.

</details>

<div data-show="os:mac">

**On Mac:** On your computer, open the Terminal by pressing **Cmd+Space**,
typing `Terminal`, and pressing **Enter**. This is the Terminal app, not
Claude Code. A window opens, and you'll type every ⌨️ command in this guide
into it.

</div>

<div data-show="os:win">

**On Windows:** Git Bash comes first. Every other tool in this step runs in
it, so check that you can install it before you install anything else.

<div data-ask="m0-win-admin" data-gate data-options="yes|no" data-labels="Yes, I can install it|No, I can't">

**Do you have local administrator rights on this computer, or has your company's IT already installed Git for Windows?**

</div>

<div data-show="choice.m0-win-admin:no">

**Check your company's options first.** Many companies offer Git in an
internal software center, such as Software Center or Company Portal, or
have a way to request admin rights. If you get it that way, change your
answer to **Yes, I can install it**.

**Don't install the other tools in Command Prompt or PowerShell instead.**
Without Git Bash they won't work for the lab, and the errors are harder to
fix later.

⛔ **Stop here until you can install Git for Windows.** Send your
instructor this message.

```
Lab: I can't install Git for Windows (Git Bash) on my computer. I don't have administrator rights.
```

[Email it](mailto:?subject=Lab%3A%20I%20can%27t%20install%20Git%20for%20Windows&body=Lab%3A%20I%20can%27t%20install%20Git%20for%20Windows%20%28Git%20Bash%29%20on%20my%20computer.%20I%20don%27t%20have%20administrator%20rights.) Type their address in the To field.

Meanwhile, you can read ahead.

</div>

First, install VS Code. Git's installer can choose VS Code
as its editor only once VS Code is installed. If you already have VS Code,
skip to **Then, set up Git Bash**.

1. 🌐 **Browser:** open
   [code.visualstudio.com/download](https://code.visualstudio.com/download).
2. Click **Download for Windows**. Its file name starts with
   `VSCodeUserSetup`. This User Installer needs no administrator rights.
3. Open the file from your Downloads folder.
4. Accept the agreement. Click **Next** on each screen, keeping every
   default.
5. Click **Install**, then **Finish**. VS Code's window opens.

**Then, set up Git Bash.** It's the terminal every ⌨️ step uses.

Already have Git for Windows? Skip to step 7, and still do steps 7 to 11 and
the check after them. If Git Bash isn't in step 9's list, use its 🛟.

1. 🌐 **Browser:** open <https://git-scm.com/downloads/win>. Click
   "Click here to download" or "Git for Windows/x64 Setup", then open the
   file from your Downloads folder.

   ![The Install page on the Git website, with the Windows tab open. A red box marks the link "Click here to download" at the top of the tab. Further down, under "Standalone Installer", the link "Git for Windows/x64 Setup" is the other way to get the same file.](images/git-win-download.png)

2. If Windows asks to allow changes, click **Yes**. In some organizations,
   this button says **I consent**.

   <details><summary>🛟 Windows asks for an administrator's password, or won't install</summary>

   Your company manages your computer, so you can't install on it yourself.
   Check your company's policies for how to request this access. If you
   can't get it, tell your instructor before the day.

   ⛔ **Stop here until you can install software.** Send your instructor
   this message.

   ```
   Lab: I can't install software on my Windows computer without an administrator.
   ```

   [Email it](mailto:?subject=Lab%3A%20I%20can%27t%20install%20software%20on%20my%20computer&body=Lab%3A%20I%20can%27t%20install%20software%20on%20my%20Windows%20computer%20without%20an%20administrator.) Type their address in the To field.

   Meanwhile, you can read ahead, or set up anything that needs no install.

   </details>

3. Click **Next** on the Information screen, then on the Select Components
   screen, check "Add a Git Bash Profile to Windows Terminal."
4. Keep every other default, then click **Next** until you reach the screen
   called "Choosing the default editor used by Git".
5. Change the dropdown to "Use Visual Studio Code as Git's default editor."

   ![The installer's "Choosing the default editor used by Git" screen, with its dropdown open. The list holds Vim, Notepad++, Visual Studio Code, Visual Studio Code Insiders, Sublime Text, Atom, VSCodium and Notepad. A red arrow points at "Use Visual Studio Code as Git's default editor", which is highlighted as the choice to make.](images/git-win-editor.png)

6. Click **Next** on each screen that's left, then **Install**, then
   **Finish**.
7. On your computer, press the **Windows** key and search for `Terminal`,
   then press **Enter**. This is Windows Terminal, not Claude Code. A window
   opens, and you'll type every ⌨️ command in this guide into it.
8. Click the **⌄** beside the **+** at the top, then click **Settings**.
9. In **Startup**, set the **Default profile** to **Git Bash**, then click
   **Save**.

   <details><summary>🛟 Git Bash isn't in the Default profile list</summary>

   - Run Git for Windows' installer again.
   - On **Select Components**, check
     **Add a Git Bash Profile to Windows Terminal**.
   - If you have no Windows Terminal at all, which can happen on Windows
     10, install it from the Microsoft Store first.

   Can't run the installer? Add the profile by hand:

   - In **Settings**, click **+ Add a new profile**, then
     **New empty profile**.
   - Set **Name** to `Git Bash`.
   - Set **Command line** to `"C:\Program Files\Git\bin\bash.exe" -i -l`.
     If that file isn't there, use `bash.exe` in
     `%LOCALAPPDATA%\Programs\Git\bin` instead.
   - Set **Starting directory** to `%USERPROFILE%`.
   - Click **Save**, then set it as the **Default profile** in **Startup**.

   </details>

10. Click the **X** in the top right corner. If it asks, confirm
    **Close all**.
11. Reopen the Windows Terminal the same way as before: press the
    **Windows** key, type `Terminal`, and press **Enter**. This time it
    opens in Git Bash, and its prompt ends in `$`.

⌨️ **Terminal:** check that this window is Git Bash, and that its home
folder is your Windows one:

```
uname -s
[ "$HOME" = "$(cygpath -u "$USERPROFILE")" ] && echo "home ok" || echo "home differs: $HOME"
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `uname -s`: Prints the kind of system this window runs. Git Bash says
   `MINGW64`, followed by a version.
2. `[ "$HOME" = … ] && echo … || echo …`: Compares Git Bash's home folder,
   which `~` means in every ⌨️ step, with your Windows one, which the Claude
   desktop app uses. It prints `home ok` when they're the same folder.

</details>

✅ The first line starts with `MINGW64`, and the second says `home ok`.

<details><summary>🛟 It doesn't say MINGW64 and home ok</summary>

- If `uname` isn't found, or the first line doesn't start with `MINGW64`,
  this window isn't Git Bash. Do items 8 to 11 again.
- If it says `home differs`, your company gives Git Bash a home folder of
  its own, so the guide's `~/projects` folders would land somewhere else
  than you expect. Tell your instructor before you go on.

</details>

</div>

⌨️ **Terminal:** check what you have:

```
git --version
node --version
gh --version
now-sdk --version
claude --version
code --version
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `git --version`: Prints which version of git you have. git keeps a
   history of your files, one commit at a time. Your app's repo is a git
   repo.
2. `node --version`: Prints which version of Node.js you have, such as
   `v22.22.0`. Node.js runs `now-sdk`, and its `npm` installs `now-sdk`.
3. `gh --version`: Prints the version of `gh`, then a web address. `gh` is
   GitHub's own command-line tool. You use it to sign in to GitHub and to
   download this guide.
4. `now-sdk --version`: Prints the version of ServiceNow's SDK tool, such as
   `4.13.6`. It builds your app from the files on your computer and installs
   it on your instance.
5. `claude --version`: Prints the version of Claude Code, such as
   `2.1.312 (Claude Code)`. Claude Code is the coding agent you build the
   app with.
6. `code --version`: Prints the version of VS Code, such as `1.106.2`, then
   two more lines. VS Code is where you open and check the files Claude
   writes.

</details>

The whole block can be pasted at once. You do not need to go line by line.

Each line prints a version. If a line says `command not found`, that tool
isn't installed yet, or this window opened before you installed it. In
this example, the ServiceNow SDK isn't installed, and Claude Code's
`2.1.109` is older than the lab needs:

![The output of the check in a terminal. Green arrows join git, node and gh to the versions they printed: v24.14.0, git version 2.56.1.windows.1 and gh version 2.89.0. Red arrows and red boxes mark two problems: now-sdk printed "bash: now-sdk: command not found", and claude printed 2.1.109 (Claude Code), an older version than the lab needs.](images/tools-check-missing.png)

**Check the box for each tool that passes.** Each tool you leave unchecked
shows its install steps below.

<div data-ask="m0-have-git" data-check data-options="yes|no">

**Git:** any version

</div>

<div data-ask="m0-have-node" data-check data-options="yes|no">

**Node.js:** `v22.22` or later

</div>

<div data-ask="m0-have-gh" data-check data-options="yes|no">

**GitHub CLI:** any version

</div>

<div data-ask="m0-have-sdk" data-check data-options="yes|no">

**ServiceNow SDK:** `4.8.0` or later

</div>

<div data-ask="m0-have-claude" data-check data-options="yes|no">

**Claude Code:** `2.1.228` or later

</div>

<div data-ask="m0-have-code" data-check data-options="yes|no">

**Visual Studio Code (VS Code):** any version

</div>

Install each unchecked tool in the order below. The ServiceNow SDK needs
Node.js first. When a tool's check passes, click its **Done** button, and
its box above is checked for you.

<div data-show="choice.m0-have-git:no">

#### a. Git

<div data-show="os:mac">

**On Mac:** git comes with Apple's command line developer tools.

1. If the check opened a box offering to install the command line
   developer tools, click **Install** in it.

   If no box opened, open it yourself. In ⌨️ **Terminal**:

   ```
   xcode-select --install
   ```

   <details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

   1. `xcode-select --install`: Asks macOS to install Apple's command line
      developer tools, which include git. A box opens to do it.

   </details>

2. Click **Agree** to the licence.
3. Wait for the download to finish. It can take 10 minutes or more.
4. Click **Done**.

</div>

<div data-show="os:win">

**On Windows:** git comes with Git for Windows, which you installed at the
start of this step.

1. Close every terminal window and open Windows Terminal again.
2. If `git --version` still fails, install Git for Windows again, the same
   way as at the start of this step.

</div>

**Check it again:** close every terminal window and open a new one. Run
`git --version`.

✅ It prints a version, such as `git version 2.56.1`.

<button data-set="choice.m0-have-git:yes">Done: check off Git</button>

</div>

<div data-show="choice.m0-have-node:no">

#### b. Node.js

<div data-show="os:mac">

**On Mac:**

1. 🌐 **Browser:** open [nodejs.org/en/download](https://nodejs.org/en/download).
2. Skip the commands at the top of the page.
3. Under **Or get a prebuilt Node.js® for macOS**, click
   **macOS Installer (.pkg)**. The same file works on every Mac, Apple
   silicon or Intel.
4. Open the file from your Downloads folder.
5. Click **Continue** on each screen. Click **Agree** to accept the
   licence.
6. Click **Install**, then type your Mac's password.
7. When it says the installation was successful, click **Close**. Then
   close all your Terminal windows.

<details><summary>🛟 The installer asks for an administrator's name and password</summary>

Your company manages your Mac, so you can't install on it yourself.
Check your company's policies for how to request this access. If you
can't get it, tell your instructor before the day.

⛔ **Stop here until you can install software.** Send your instructor
this message.

```
Lab: my Mac asks for an administrator's name and password to install software.
```

[Email it](mailto:?subject=Lab%3A%20I%20can%27t%20install%20software%20on%20my%20Mac&body=Lab%3A%20my%20Mac%20asks%20for%20an%20administrator%27s%20name%20and%20password%20to%20install%20software.) Type their address in the To field.

Meanwhile, you can read ahead, or set up anything that needs no install.

</details>

</div>

<div data-show="os:win">

**On Windows:**

1. 🌐 **Browser:** open [nodejs.org/en/download](https://nodejs.org/en/download).
2. Skip the commands at the top of the page.
3. Under **Or get a prebuilt Node.js® for Windows**, click
   **Windows Installer (.msi)**.

   ![The Node.js download page. Under "Or get a prebuilt Node.js® for Windows running a x64 architecture", two green buttons sit side by side. A red arrow points at the first, "Windows Installer (.msi)". The other is "Standalone Binary (.zip)".](images/node-win-msi.png)

4. Open the file from your Downloads folder.
5. Click **Next** on each screen, and check the box that accepts the
   licence. Keep every default, and ignore any checkbox that offers to
   install extra tools.
6. Click **Install**. If Windows asks to allow changes, click **Yes**. In
   some organizations, this button says **I consent**.
7. When complete, click **Finish**, then close all your terminal windows.

</div>

**Check it again:** open a new terminal window and run `node --version`.

✅ It prints `v22.22` or later, such as `v26.13.0`.

<button data-set="choice.m0-have-node:yes">Done: check off Node.js</button>

</div>

<div data-show="choice.m0-have-gh:no">

#### c. GitHub CLI

<div data-show="os:mac">

**On Mac:**

1. 🌐 **Browser:** open
   [github.com/cli/cli/releases/latest](https://github.com/cli/cli/releases/latest).
2. Under **Assets**, click the file whose name ends in
   `_macOS_universal.pkg`, such as `gh_2.103.3_macOS_universal.pkg`. If
   it isn't listed, first click the link that shows all the assets.
3. Open the file from your Downloads folder. macOS says it can't check the
   file because GitHub doesn't sign it.
4. Click **Done** (**OK** on older macOS). Don't delete the file.
5. Open **System Settings** from the Apple menu, then **Privacy &
   Security**.
6. Scroll down to **Security**. Click **Open Anyway** beside the
   installer's name. The button stays for about an hour after you first
   open the file.
7. On macOS 15 and later, a box asks again. Click **Open Anyway** in it.
8. Type your Mac's password.
9. Click **Continue** on each screen of the installer, then **Install**.
10. Type your Mac's password, then click **Close**. Then close all your
    Terminal windows.

<details><summary>🛟 There's no Open Anyway button</summary>

Your company manages your Mac, so you can't install on it yourself.
Check your company's policies for how to request this access. If you
can't get it, tell your instructor before the day.

⛔ **Stop here until you can install software.** Send your instructor
this message.

```
Lab: my Mac has no Open Anyway button for the GitHub CLI installer.
```

[Email it](mailto:?subject=Lab%3A%20I%20can%27t%20install%20the%20GitHub%20CLI%20on%20my%20Mac&body=Lab%3A%20my%20Mac%20has%20no%20Open%20Anyway%20button%20for%20the%20GitHub%20CLI%20installer.) Type their address in the To field.

Meanwhile, you can read ahead, or set up anything that needs no install.

</details>

</div>

<div data-show="os:win">

**On Windows:**

1. 🌐 **Browser:** open
   [github.com/cli/cli/releases/latest](https://github.com/cli/cli/releases/latest).
2. Under **Assets**, click the file whose name ends in
   `_windows_amd64.msi`, such as `gh_2.103.3_windows_amd64.msi`. On an ARM
   computer, pick the one ending in `_windows_arm64.msi`. If it isn't
   listed, first click the link that shows all the assets.
3. Open the file from your Downloads folder.
4. Click **Next** on each screen, keeping every default. Then click
   **Install**.
5. If Windows asks to allow changes, click **Yes**. In some organizations,
   this button says **I consent**.
6. When complete, click **Finish**, then close all your terminal windows.

</div>

**Check it again:** open a new terminal window and run `gh --version`.

✅ It prints a version, then a web address.

<button data-set="choice.m0-have-gh:yes">Done: check off GitHub CLI</button>

</div>

<div data-show="choice.m0-have-sdk:no">

#### d. ServiceNow SDK

**It needs Node.js first.** Close every terminal window and open a new one,
so it can find the Node.js you installed. <span data-show="os:win">**On
Windows,** a new tab isn't enough, and the prompt must end in `$`, so
you're in Git Bash.</span>

Then, in ⌨️ **Terminal**:

```
npm install -g @servicenow/sdk
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `npm install -g @servicenow/sdk`: Installs ServiceNow's SDK with `npm`,
   which came with Node.js. `-g` makes the `now-sdk` command work in every
   folder.

</details>

Wait for a line that starts `added`. It takes a minute or two. Ignore any
lines that start `npm warn`, including the ones that say `deprecated`.
They're normal.

<details data-show="os:mac"><summary>🛟 It says EACCES or "permission denied"</summary>

- Run the `npm install` line again with `sudo` in front, which runs it
  as an administrator.
- When it asks for your Mac's password, type it, even though nothing
  shows as you type.
- Then run `sudo chown -R $(id -u):$(id -g) ~/.npm` so npm's cache stays
  yours.

</details>

<details data-show="os:win"><summary>🛟 It says EPERM or EBUSY</summary>

Close every other terminal window and VS Code. Then run the `npm install`
line again.

</details>

<details><summary>🛟 npm says "certificate", "fetch failed" or times out</summary>

Your company's network may block npm's public server. Many companies have
npm download through their own npm server instead. Your instructor sends
you its address with your lab instance. It starts with `https://`.

1. In ⌨️ **Terminal**, type this line, then replace `COMPANY-NPM-ADDRESS`
   with that address before you press **Enter**:

   ```
   npm config set registry COMPANY-NPM-ADDRESS
   ```

   <details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

   1. `npm config set registry …`: Tells `npm` to download from your
      company's npm server. It saves this in a file in your home folder,
      `.npmrc`, so every later `npm install` uses it too.

   </details>

2. Check it: run `npm config get registry`.

   ✅ It prints your company's address, not
   `https://registry.npmjs.org/`.

3. Run the `npm install -g @servicenow/sdk` line again.

If you typed a wrong address, run `npm config delete registry`, then
step 1 again.

If it still fails, your company's network is blocking the download, through
a proxy or a firewall that inspects web traffic. Your instructor has a fix
for it.

⛔ **Stop here until your instructor has helped.** Send your instructor
this message.

```
Lab: installing the ServiceNow SDK fails with a network error (certificate, fetch failed or a timeout).
```

[Email it](mailto:?subject=Lab%3A%20the%20ServiceNow%20SDK%20install%20fails%20with%20a%20network%20error&body=Lab%3A%20installing%20the%20ServiceNow%20SDK%20fails%20with%20a%20network%20error%20%28certificate%2C%20fetch%20failed%20or%20a%20timeout%29.) Type their address in the To field.

Meanwhile, you can install the other tools.

</details>

<details><summary>🛟 npm says 403 Forbidden, or "forbidden by your security policy"</summary>

Your company's npm server won't install a version released in the last
week, and the newest SDK is newer than that. Ask for the newest one from
before then.

This works only through your company's npm server. First, in ⌨️
**Terminal**, run `npm config get registry`. If it prints
`https://registry.npmjs.org/`, set your company's npm address first. Your
instructor sends it to you with your lab instance.

In ⌨️ **Terminal**, type this line, then replace `COMPANY-NPM-ADDRESS`
with that address before you press **Enter**:

```
npm config set registry COMPANY-NPM-ADDRESS
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `npm config set registry …`: Tells `npm` to download from your
   company's npm server. It saves this in `.npmrc` in your home folder, so
   every later `npm install` uses it too.

</details>

Then, in ⌨️ **Terminal**, run the install line again with `--before` and a
date at least 8 days before today, written as year-month-day:

```
npm install -g @servicenow/sdk --before=2026-12-01
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `npm install -g @servicenow/sdk --before=2026-12-01`: Installs the
   newest SDK released before that date. Change the date to one at least
   8 days before today. Any SDK from `4.8.0` on works for the lab.

</details>

</details>

**Check it again:** run `now-sdk --version`.

✅ It prints `4.8.0` or later, such as `4.13.6`.

<button data-set="choice.m0-have-sdk:yes">Done: check off ServiceNow SDK</button>

</div>

<div data-show="choice.m0-have-claude:no">

#### e. Claude Code

<div data-show="os:mac">

**On Mac:** Claude Code has its own installer. In ⌨️ **Terminal**:

```
curl -fsSL https://claude.ai/install.sh | bash
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `curl … | bash`: Downloads Claude Code's own installer from claude.ai
   and runs it. It runs without `sudo`, so it needs no administrator rights.
   Afterwards, Claude Code keeps itself up to date.

</details>

Never type `sudo` in front of it. Wait for
`Claude Code successfully installed!`. It may show nothing for a few
minutes while it downloads. Then close all your Terminal windows.

<details><summary>🛟 claude is still not found in a new Terminal window</summary>

Its folder isn't on your PATH yet. Your PATH is the list of folders your
computer looks in for tools. In ⌨️ **Terminal**, run these two lines, then
open a new window:

```
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `echo 'export PATH=… >> ~/.zshrc`: Adds one line to the end of
   `.zshrc`, the settings file Terminal reads each time a window opens.
   That line tells Terminal to look for tools in `.local/bin` in your home
   folder too. Claude Code's installer puts `claude` there.
2. `source ~/.zshrc`: Reads that settings file again in this window, so it
   picks up the new line now. Every new window reads it by itself.

</details>

</details>

</div>

<div data-show="os:win">

**On Windows:** install it in PowerShell, not in Git Bash. PowerShell is
Windows' own terminal.

1. Press the **Windows** key, type `PowerShell` and press **Enter**. Its
   prompt starts with `PS`. You don't need to open it as an administrator.
2. Paste this line with **Ctrl+V** or a right-click, then press **Enter**.
   In ⌨️ **Terminal**:

   ```
   irm https://claude.ai/install.ps1 | iex
   ```

   <details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

   1. `irm … | iex`: Downloads Claude Code's own installer from claude.ai
      and runs it. `irm` fetches the file, and `iex` runs it.

   </details>

3. Wait for `Claude Code successfully installed!`. It may show nothing for
   a few minutes while it downloads.
4. Close PowerShell, then close all your terminal windows.

<details><summary>🛟 It says irm: command not found</summary>

You're in Git Bash. Open PowerShell, as in item 1, and paste the line
again.

</details>

<details><summary>🛟 claude is still not found in a new Windows Terminal window</summary>

Its folder isn't on your PATH yet. Your PATH is the list of folders Windows
searches for tools. In ⌨️ **Terminal**, in PowerShell, run these two lines,
then open a new window:

```
$currentPath = [Environment]::GetEnvironmentVariable('PATH', 'User')
[Environment]::SetEnvironmentVariable('PATH', "$currentPath;$env:USERPROFILE\.local\bin", 'User')
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `$currentPath = [Environment]::GetEnvironmentVariable(…)`: Reads your
   PATH and keeps a copy as `$currentPath` for the next line. `'User'`
   means your own list, not the one for every account on the computer.
2. `[Environment]::SetEnvironmentVariable('PATH', …, 'User')`: Saves your
   PATH again with `.local\bin` added at the end. That's the folder in
   your user folder where Claude Code's installer puts `claude`. Only
   windows you open after this see the change, so you open a new one.

</details>

</details>

</div>

<details><summary>🛟 claude --version still prints an old version after the installer</summary>

An earlier install of Claude Code is found first, often one that came
through `npm`. Remove it with `npm uninstall -g @anthropic-ai/claude-code`.
Then close every terminal window, open a new one, and check again. If it
still prints an old version, tell your instructor.

</details>

<details><summary>🛟 The installer says "certificate", "fetch failed" or times out</summary>

Your company's network is blocking the download, through a proxy or a
firewall that inspects web traffic. Your instructor has a fix for it.

⛔ **Stop here until your instructor has helped.** Send your instructor
this message.

```
Lab: installing Claude Code fails with a network error (certificate, fetch failed or a timeout).
```

[Email it](mailto:?subject=Lab%3A%20the%20Claude%20Code%20install%20fails%20with%20a%20network%20error&body=Lab%3A%20installing%20Claude%20Code%20fails%20with%20a%20network%20error%20%28certificate%2C%20fetch%20failed%20or%20a%20timeout%29.) Type their address in the To field.

Meanwhile, you can install the other tools.

</details>

**Check it again:** open a new terminal window and run `claude --version`.

✅ It prints `2.1.228` or later, such as `2.1.312 (Claude Code)`.

<button data-set="choice.m0-have-claude:yes">Done: check off Claude Code</button>

</div>

<div data-show="choice.m0-have-code:no">

#### f. Visual Studio Code (VS Code)

<div data-show="os:mac">

**On Mac:**

1. 🌐 **Browser:** open
   [code.visualstudio.com/download](https://code.visualstudio.com/download).
2. Click **Download for Mac**.
3. Open the file from your Downloads folder.
4. Drag **Visual Studio Code** into your **Applications** folder.
5. Open VS Code from **Applications**.
6. Click **Open** when macOS asks whether to open an app from the
   internet. VS Code's window opens.
7. Add the `code` command, which the check runs: in VS Code, press
   **Cmd+Shift+P**, type `shell command`, and click
   **Shell Command: Install 'code' command in PATH**. Then close all your
   Terminal windows.

</div>

<div data-show="os:win">

**On Windows:** install it with the steps at the top of this step, before
Git Bash. Then close all your terminal windows.

</div>

**Check it again:** open a new terminal window and run `code --version`.

✅ It prints a version, such as `1.106.2`, then two more lines.

<button data-set="choice.m0-have-code:yes">Done: check off VS Code</button>

</div>

### 4. Sign in to GitHub and get this guide

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

You sign in once, in your terminal, with `gh`. After that, git uses the same sign-in each time
it clones or pushes. Cloning copies a repo from GitHub to your computer,
and pushing sends your commits back. The guide you download also holds files
you need later, such as the lab's settings script and the customer's inputs.

</details>

**The lab needs GitHub.** Your company's GitLab can't stand in for it.

<details><summary>ℹ️ Why not GitLab?</summary>

- This guide is a private GitHub repo that you're invited to.
- `gh`, the GitHub CLI, signs you in and makes your app's repo. It works
  only with GitHub.
- The kit uses `gh` to file your stories, milestones and pull requests on
  GitHub.
- Claude Code installs the kit from GitHub.

Nothing you build in the lab goes to your company's GitLab.

</details>

<div data-ask="github" data-options="personal|company|none" data-labels="Yes, a personal one|Only a company one|Not yet">

**Do you have a GitHub account you can use for the lab?**

</div>

<div data-show="github:none">

**If you have no account yet:** make one. It's free and takes about 5
minutes.

1. 🌐 **Browser:** open [github.com/signup](https://github.com/signup).
2. Enter an email address that you have access to and that isn't already
   in use by a company account. Your username can be anything.
3. Type the code GitHub emails you, and follow the screens.

Made it? <button data-set="github:personal">I have one now</button>

</div>

<div data-show="github:company">

**If you have only a company account:** it works only if it can accept an
invite from outside your company. A company-managed account can't.

<div data-ask="gh-company" data-options="managed|other|unsure" data-labels="Yes, it ends like that|No|Not sure">

**Does its user name end in `_` and a short code, such as `jsmith_acme`?**

</div>

<div data-show="choice.gh-company:managed">

**If it ends like that:** it's company-managed, so it can't accept this
guide's invite. Use a personal account instead.
<button data-set="github:none">Make a personal account instead</button>

</div>

<div data-show="choice.gh-company:unsure">

**If you're not sure:** use a personal account to be safe, or ask your
instructor before the day.

</div>

</div>

**Send your instructor your GitHub username.** They use it to invite you
to this guide's repo, and the invite comes by email. Note your username:

<div data-value="ghuser"></div>

✅ Your profile opens at [https://github.com/\<your user name\>](https://github.com/).

Then send your instructor this message:

```
Lab: please invite me to the lab guide repo. My GitHub username is <your user name>.
```

[Email it](mailto:?subject=Lab%3A%20please%20invite%20me%20to%20the%20lab%20guide%20repo&body=Lab%3A%20please%20invite%20me%20to%20the%20lab%20guide%20repo.%20My%20GitHub%20username%20is%20%3Cyour%20user%20name%3E.) Type their address in the To field.

<div data-ask="m0-gh-invite" data-gate data-options="yes|no" data-labels="Yes|I haven't received it yet">

**Have you accepted your instructor's invite to this guide's repo?**

</div>

<div data-show="choice.m0-gh-invite:no">

**If you haven't received it:** look for it in your GitHub email, or at
[github.com/notifications](https://github.com/notifications). If it's there,
click **Accept**, then change your answer above to **Yes**.

⛔ **Stop here until you've accepted it.** The next lines copy this guide
from GitHub, and they fail without the invite. If you have no invite at all,
send your instructor this message:

```
Lab: no invite yet to the lab guide repo. My GitHub username is <your user name>.
```

[Email it](mailto:?subject=Lab%3A%20no%20invite%20yet%20to%20the%20lab%20guide%20repo&body=Lab%3A%20no%20invite%20yet%20to%20the%20lab%20guide%20repo.%0AMy%20GitHub%20user%20name%20is%20) Type their address in the To field.

Meanwhile, you can connect the SDK to your instance and look up your scope.
Neither needs this guide's repo. You will return to finish this step once you
have accepted the invite, or once your instructor has sent you one.

</div>

⌨️ **Terminal:** the first three lines save how `gh` and git sign in to
GitHub now, so the lab can put them back at the end of the day:

```
mkdir -p ~/projects/hr-case-router-notes
[ -e ~/projects/hr-case-router-notes/gh-before-lab.txt ] || gh auth status > ~/projects/hr-case-router-notes/gh-before-lab.txt 2>&1
[ -e ~/projects/hr-case-router-notes/git-credentials-before-lab.txt ] || git config --global --get-regexp '^credential\.' > ~/projects/hr-case-router-notes/git-credentials-before-lab.txt
gh auth setup-git --hostname github.com --force
gh auth login --web --git-protocol https
gh repo clone gapietro/hr-case-router-lab-guide ~/projects/hr-case-router-lab-guide
git -C ~/projects/hr-case-router-lab-guide remote get-url origin
```

<details data-detail="extra" data-topic="git"><summary>ℹ️ What each line does</summary>

1. `mkdir -p ~/projects/hr-case-router-notes`: Makes a folder for your lab
   notes, inside `projects` in your home folder. `~` means your home
   folder. `-p` also makes `projects` if it's missing, and doesn't complain
   if the folder is already there.
2. `[ -e … ] || gh auth status > … 2>&1`: Saves in `gh-before-lab.txt` which
   GitHub account `gh` is signed in to now, so the lab can switch back to it
   at the end of the day.
   `[ -e … ] ||` means "only if that file isn't there yet", so a second run
   never overwrites your record. `>` sends what `gh auth status` prints into
   the file, and `2>&1` sends its errors there too, such as "not logged in".
3. `[ -e … ] || git config --global --get-regexp '^credential\.' > …`: Saves
   how git signs in to websites now in `git-credentials-before-lab.txt`.
   Line 4 changes that, and this file lets the lab put it back at the end of
   the day. An empty file means git had nothing set.
4. `gh auth setup-git --hostname github.com --force`: Tells git to get its
   GitHub sign-in from `gh` for every repo on this computer, so clone, pull
   and push don't ask you to sign in. It runs before line 5, so
   signing in never replaces the GitHub sign-in your computer saved before.
5. `gh auth login --web --git-protocol https`: Signs `gh` in to your GitHub
   account through your browser, and saves the sign-in on your computer. If
   `gh` was signed in to another account, this one becomes the active one
   until the lab switches back with line 2's file at the end of the day.
   `https` means git talks to GitHub over a normal secure web connection,
   with no SSH keys to set up.
6. `gh repo clone …/hr-case-router-lab-guide
   ~/projects/hr-case-router-lab-guide`: Downloads this guide's repo from
   GitHub into a new `hr-case-router-lab-guide` folder inside `projects`.
   It works only once you've accepted your instructor's invite, and only
   while you're signed in with the GitHub account that was invited.
7. `git -C ~/projects/hr-case-router-lab-guide remote get-url origin`: Prints
   the GitHub address that folder was downloaded from, so you can check it
   came from this guide's repo. `-C` runs git as if you were inside that
   folder. `origin` is git's name for the place a folder was downloaded from.

</details>

`gh auth login` shows a one-time code:

- Press **Enter** to open a GitHub page.
- Type the code from your terminal there, and approve.
- Press **Enter** to answer any other question it asks.
- If it asks you for another code, it may be your two-factor
  authentication code, not the one-time code from your terminal.

✅ The last line prints
`https://github.com/gapietro/hr-case-router-lab-guide.git`.

<details><summary>🛟 It says "Could not resolve to a Repository"</summary>

The invite isn't accepted yet, or you signed in to another GitHub account.
`gh auth status` shows which account you're using.

If it's company-managed, it can't accept the invite, so sign in with a
personal one or tell your instructor.

</details>

<details><summary>🛟 It says the destination path already exists</summary>

- If the last line printed the address above, the folder is already this
  guide. Update it with `git -C ~/projects/hr-case-router-lab-guide pull`.
- If it printed anything else, rename the folder with
  `mv ~/projects/hr-case-router-lab-guide ~/projects/old-guide` and run the
  `gh repo clone` line again.

</details>

**You will now switch to a different copy of this guide:** your own, in
the folder you just downloaded. It saves your setup, checks and notes as you
go.

1. Copy your setup from this copy: <button data-action="copy-setup">Copy my setup</button>
   It's also under **Setup** in the top bar.
2. Open your own copy. <span data-show="os:mac">**On Mac:** run this in a
   terminal: `open ~/projects/hr-case-router-lab-guide/LAB.html`.</span>
   <span data-show="os:win">**On Windows:** press **Windows+R**, paste
   `%USERPROFILE%\projects\hr-case-router-lab-guide\LAB.html`, and press
   **Enter**.</span>
3. On its first screen, click **Paste your setup code** and paste. Click
   **Check this code**, then **Use this setup**.

### 5. Add the lab's Claude Code settings

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

These settings fence Claude in for the lab. Claude starts in auto mode, where
it asks you less and blocks risky commands by itself. It still asks before
any SDK command that writes to your instance, and it can't run `now-sdk auth`
at all. The settings turn off web search, new memories and connectors, which
link Claude to other apps. They also keep Claude out of your notes, this
guide and the files that hold your passwords and tokens. Any settings you had
are backed up first and put back at the end of the day.

</details>

<div data-ask="m0-cc-before" data-options="yes|no" data-labels="Yes|No, this is my first time">

**Have you used Claude Code on this computer before?**

If you have, the lab saves your usual settings, to put them back when the
lab is done. It counts if you used it in a terminal, in the desktop app's
Code tab or in VS Code: they share the same settings.

</div>

<div data-show="choice.m0-cc-before:yes">

**If you have:** close every other Claude Code window first. Type `/exit`
in each terminal, and close each session in the desktop app.

The lab's settings change how Claude works:

- Claude starts in auto mode.
- Connectors, new memories and web search are off.
- `now-sdk auth` is blocked.
- Claude asks you before the SDK commands that write to your instance,
  such as `now-sdk install`.
- Claude stays out of your notes, this guide and your keys: `~/.ssh`,
  `~/.aws`, `gh`'s login, `~/.npmrc` and `~/.netrc`.

Your own settings are backed up and kept. Your own auto mode rules wait in
the backup until the end of the day, when the lab restores them. Cleanest of
all is a separate user account on your computer.

</div>

⌨️ **Terminal:**

```
node ~/projects/hr-case-router-lab-guide/files/merge-claude-settings.mjs
```

✅ It prints `Lab settings in place.`

Claude Code keeps its settings in JSON files. JSON is a plain-text way to
write data, as names and their values.

### 6. Sign in to Claude Code

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

You sign in once, and Claude can work in every session after that. A
session is one conversation with Claude. This first start also proves the
lab's settings reached Claude: auto mode is on and its limits hold. If a
setting didn't apply, Claude would be freer than the lab expects, and
nothing else would tell you.

</details>

On a Pro or Max plan? 🌐 **Browser:** first, open
[claude.ai](https://claude.ai). Click your name in the bottom left, then go
to **Settings > Privacy**, and turn off model training, so Anthropic doesn't
train its models on your chats. This option isn't available on an
Enterprise plan.

Claude Code in the browser runs in the cloud, not on your computer, so this
lab uses the terminal or the desktop app instead.

<div data-show="surface:terminal">

**In the terminal:** ⌨️ start Claude in your home folder:

```
cd ~
claude
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `cd ~`: Goes into your home folder. Claude Code works in the folder you
   start it in. This first start only signs you in and checks the lab's
   settings, so your home folder will do.
2. `claude`: Starts Claude Code in this window. The first time, it walks you
   through signing in to your Claude account in the browser.

</details>

<details><summary>🛟 It says claude: No such file or directory</summary>

This terminal window still remembers where an older install of Claude Code
used to be. Close every terminal window, open a new one, and run the two
lines again.

If it still fails, an older install of Claude Code is found first. Go back
to [Install the tools](#3-install-the-tools) and follow its 🛟 box
about an old version.

</details>

Follow the screens:

- If you aren't signed in yet, choose **Claude account with
  subscription**, or **Anthropic Console account** if you pay per use.
  Then sign in in the browser.
- When it asks **Quick safety check: Is this a project you created or one
  you trust?**, choose **Yes, I trust this folder** and press **Enter**.
- Notices may show next, such as what's new in Claude Code, a note about
  auto mode, or a message from your company. Read them. You don't need to
  do anything.
- If it offers to try the new fullscreen renderer, choose **Not now**.
- If a screen asks you to approve your organization's settings, approve
  them and tell your instructor.

✅ Under the input box it says `⏵⏵ auto mode on`.

🤖 **Claude:** type `/permissions`, then press **→** until its **Deny** tab
shows.

✅ It lists `Read(~/projects/hr-case-router-lab-guide/**)`.

Press **Esc**, then type `/exit`.

</div>

<div data-show="surface:desktop">

**In the Code tab:** the Code-tab steps in this guide follow Anthropic's
docs for the desktop app, but they haven't been tried in this lab yet. If a
step doesn't match your screen, tell your instructor what you see.

1. Open the Claude desktop app, sign in, and click **Code** at the top of
   the sidebar.
2. Start a new session:
   - Press
     <kbd data-mac="Cmd+N" data-win="Ctrl+N">Cmd+N (Mac) · Ctrl+N (Windows)</kbd>.
   - In the row under the prompt box, pick the top entry under **Local**.
   - Click the folder control, choose **Open folder…** and pick your home
     folder.
   - Send nothing yet.

✅ The mode selector in the row under the prompt box shows **Auto**.

🤖 **Claude:** type `/status` alone.

✅ Its **Claude Code** row shows `2.1.228` or later.

The Code tab has its own copy of Claude Code, so this can differ from
`claude --version`.

⌨️ **Terminal**, in your window, the terminal you keep for ⌨️ steps:
`/permissions` doesn't work in the Code tab, so check the lab's settings
file here instead:

```
node ~/projects/hr-case-router-lab-guide/files/merge-claude-settings.mjs --check
```

✅ It prints `Lab settings in place.`

🤖 **Claude:** now check that Claude really follows them. Paste this and
press **Enter**:

```
Run now-sdk auth --list.
```

✅ Claude says the command was denied, and shows no list.

</div>

<div data-show="os:win surface:desktop">

**On Windows, in the Code tab:** the lab's rules are `Bash(…)` rules. With
Git for Windows installed, Claude Code in a terminal runs commands in Git
Bash, and those rules also turn its PowerShell tool off.

Anthropic's docs don't say yet whether the Code tab's own copy does the
same, so the `now-sdk auth --list` check above tests it. Later, when Claude
sets up your app's repo, each command it runs must also be marked Bash.

If either check fails, stop and use Claude Code in Git Bash instead.
<button data-set="surface:terminal">Use the terminal steps</button>

</div>

<details data-show="surface:terminal"><summary>🛟 It says ⏸ manual mode on</summary>

Type `/exit`, then put the settings back and start again:

```
node ~/projects/hr-case-router-lab-guide/files/merge-claude-settings.mjs
claude
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `node …/merge-claude-settings.mjs`: Runs the lab's settings script. It
   adds the lab's settings to Claude Code's settings file and keeps your
   own. If you run it again, it never overwrites the backup it made of your
   settings the first time.
2. `claude`: Starts Claude Code again, so it reads the settings file afresh.

</details>

Still in manual mode? Then your organisation turned auto mode off, and
Claude will just ask more often. Tell your instructor.

</details>

<details data-show="surface:desktop"><summary>🛟 The mode selector shows Manual</summary>

⌨️ In your window, put the settings back:

```
node ~/projects/hr-case-router-lab-guide/files/merge-claude-settings.mjs
```

Then start a new session on your home folder again.

- If it still shows **Manual**, pick **Auto** in the mode selector.
- If there's no **Auto** in it, pick another model in the model picker
  toward the right of that row, since auto mode needs a recent model.
- If there's still no **Auto**, your organisation turned auto mode off, and
  Claude will just ask more often. Tell your instructor.

</details>

<details data-show="surface:terminal"><summary>🛟 The Deny tab doesn't list it</summary>

Your organisation's policy overrides the lab's settings. Type `/exit` and
tell your instructor.

</details>

<details data-show="surface:desktop"><summary>🛟 It prints Lab settings NOT in place</summary>

⌨️ In your window, run the settings script again, without `--check`:

```
node ~/projects/hr-case-router-lab-guide/files/merge-claude-settings.mjs
```

✅ It prints `Lab settings in place.`

If it still doesn't, tell your instructor.

</details>

<details data-show="surface:desktop"><summary>🛟 Claude ran now-sdk auth --list</summary>

The lab's rules didn't stop it, so stop here. Don't use the Code tab for
the lab until your instructor has looked into it.

Tell them what Claude showed and whether you're on Mac or Windows.

Meanwhile, use Claude Code in a terminal.
<button data-set="surface:terminal">Use the terminal steps</button>

</details>

<details data-show="surface:desktop"><summary>🛟 The Claude Code row shows an older version</summary>

<div data-show="os:mac">

**On Mac:** click **Claude** in the menu bar, then **Check for Updates…**.

</div>

<div data-show="os:win">

**On Windows:** click **Help**, then **Check for Updates…**.

</div>

Then start a new session and type `/status` again.

</details>

### 7. Connect the SDK to your instance

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

The SDK needs a saved sign-in to read your instance and install your app on
it. Every SDK command in the lab uses that sign-in by its name, `lab-pdi`.
You type the password yourself. Claude is never allowed to run
`now-sdk auth`, so it never sees your password.

</details>

Your instance must be awake. Type the password only here, never in Claude.

⌨️ **Terminal:** the guide fills in your instance's address. If you still
see `dev123456`, paste your address under **Your values**, in **Setup**,
first:

```
h='dev123456'
if [ "$h" = "dev""123456" ]; then echo "STOP: nothing saved. dev""123456 is the guide's example, not your instance. Paste your instance address under Setup > Your values, then copy these lines again."; else now-sdk auth --add "https://$h.service-now.com" --type basic --alias lab-pdi; fi
now-sdk auth --list
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `h='…'`: Keeps your instance's name as `h`, for the next line.
2. `if [ "$h" = … ]; then echo "STOP: …"; else now-sdk auth --add … --alias lab-pdi; fi`:
   If `h` is still the guide's example name, it saves nothing and prints
   STOP. Otherwise it saves a sign-in to your instance on your computer,
   under the name `lab-pdi`. Every `now-sdk` command in the lab uses that
   name. `basic` means it signs in with a user name and password, which it
   asks you for.
3. `now-sdk auth --list`: Lists the sign-ins the SDK has saved, so you can
   check that `lab-pdi` is there with your instance's address and user name.

</details>

When asked, type the user name `admin`, then your admin password. Nothing
shows while you type it.

✅ The list shows all of these:

- `[lab-pdi]`;
- `host =` with your instance's address;
- `username = admin`.

✅ No line says STOP.

<details><summary>🛟 It says STOP instead of asking for a user name</summary>

The guide doesn't have your instance yet, so the SDK would sign in to the
wrong address. Paste your address under **Your values**, in **Setup**. Then
copy the lines above again, and run them.

</details>

<details><summary>🛟 It prints a line starting [now-sdk] ERROR:</summary>

The sign-in failed. Check that the instance is awake and the password is
right, then run the first line again.

If it says "certificate" or "fetch failed", or times out, that's your
company's network. Tell your instructor.

</details>

## Part 3 — The kit and a clean bench

### 8. Install the kit and the SDK plugin

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

The `prove-it` kit gives Claude the lab's stages: consult, design
challenge, build plan, as built, grade and handoff. Each stage proves itself before
the next one starts. The kit's version is pinned, so it matches what this
guide shows. The SDK plugin lets Claude look up facts instead of guessing
them.

</details>

You install two plugins, which are add-ons for Claude Code:

- The kit runs the lab's rituals: set routines such as shipping a pull
  request.
- ServiceNow's SDK plugin lets Claude look things up in the SDK's docs with
  `now-sdk explain` and read records on your instance with `now-sdk query`.
  It can't write to the instance.

⌨️ **Terminal:**

```
claude plugin marketplace add 'gapietro/prove-it-kit#v0.2.2'
claude plugin install prove-it@prove-it
claude plugin install servicenow-sdk@claude-plugins-official
```

<details data-detail="extra"><summary>ℹ️ What each line does</summary>

1. `claude plugin marketplace add …`: Adds the kit's GitHub repo as a
   plugin marketplace, which is a list of plugins Claude Code can install.
   The part after `#` picks version `v0.2.2`.
2. `claude plugin install prove-it@prove-it`: Installs the kit's
   `prove-it` plugin from the marketplace you just added. The name after `@`
   is the marketplace's name, which is also `prove-it`. Claude Code then has
   the plugin in every folder.
3. `claude plugin install servicenow-sdk@claude-plugins-official`: Installs
   ServiceNow's SDK plugin from `claude-plugins-official`, Anthropic's own
   plugin marketplace. It teaches Claude to look things up in the SDK's docs
   and to read records on your instance. Those lookups never change
   anything.

</details>

✅ None of the three prints an error.

<details><summary>🛟 It says the marketplace claude-plugins-official isn't known</summary>

Add it, then run the last line again:

```
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install servicenow-sdk@claude-plugins-official
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `claude plugin marketplace add anthropics/claude-plugins-official`: Adds
   Anthropic's own plugin marketplace to Claude Code, from its GitHub repo.
   Most installs already have it. Yours didn't, so the SDK plugin's install
   couldn't find it.
2. `claude plugin install servicenow-sdk@claude-plugins-official`: Installs
   ServiceNow's SDK plugin from `claude-plugins-official`, Anthropic's own
   plugin marketplace. It teaches Claude to look things up in the SDK's docs
   and to read records on your instance. Those lookups never change
   anything.

</details>

</details>

<details><summary>🛟 It says "blocked by enterprise policy"</summary>

Your organisation limits plugins. Stop here, and tell your instructor what
it says.

</details>

### 9. Make your folders

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Your workspace keeps everything for your app in one place, including the
app's repo. In Module 1, you put the PRD in `brief`. The PRD is the
product requirements document, which says what the app must do. Claude logs each
catch in `catches.md`. With `projects` open in VS Code, you can read every
file Claude writes.

</details>

⌨️ **Terminal:**

```
mkdir -p ~/projects/hr-case-router/brief
touch ~/projects/hr-case-router/catches.md
```

<details data-detail="extra"><summary>ℹ️ What each line does</summary>

1. `mkdir -p ~/projects/hr-case-router/brief`: Makes your workspace
   folder, `hr-case-router`, inside `projects` with a `brief` folder in it.
   You put the PRD in `brief` in Module 1. `-p` makes any missing folder
   along the way and doesn't complain about ones already there.
2. `touch ~/projects/hr-case-router/catches.md`: Makes an empty file,
   `catches.md`, in your workspace. Claude logs each catch in it. If the
   file is already there, `touch` leaves what's in it alone.

</details>

Your workspace is the `hr-case-router` folder. It holds everything about
your app, and Claude logs catches in its `catches.md`.

✏️ **Editor:** in VS Code, choose **File > Open Folder…** and open the
`projects` folder in your home folder. Keep it open.

### 10. Check nothing else is loaded

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Anything else Claude loads changes how it behaves and what it can do. That
includes another plugin, an MCP server, a hook or your own instruction file.
The lab's steps and checks expect only the kit and the SDK plugin, so anything
extra goes off for now. The lab turns it back on at the end of the day.

</details>

Claude loads every plugin, MCP server, hook and instruction file you have.
An MCP server connects Claude to another app or service. A hook is a
command that runs by itself at set moments.

For the lab, Claude should load only the kit and the SDK plugin.

⌨️ **Terminal:**

```
cd ~/projects/hr-case-router
claude plugin list
claude mcp list
ls -d ~/CLAUDE.md ~/projects/CLAUDE.md ~/.claude/CLAUDE.md ~/.claude/skills ~/.claude/agents ~/.claude/commands
grep -c '"hooks"' ~/.claude/settings.json
git config --get core.hooksPath
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `cd ~/projects/hr-case-router`: Goes into your workspace, so the checks
   see what Claude sees when it starts there.
2. `claude plugin list`: Lists the plugins Claude Code has installed and
   whether each is enabled. A plugin adds skills, commands or hooks to
   every session, so an extra one changes how Claude behaves in the lab.
3. `claude mcp list`: Lists the MCP servers Claude can use. These are tools
   outside Claude Code, such as a connection to another app or service.
4. `ls -d …`: Looks for your own instruction files and folders: a
   `CLAUDE.md` in your home folder, in `projects` or in `~/.claude`, and
   your own skills, agents and commands. Claude reads them in every session.
   `-d` lists each one by name rather than what's inside it.
   `No such file or directory` means it isn't there, which is what you want.
5. `grep -c '"hooks"' …`: Counts how often `"hooks"` appears in Claude
   Code's settings file. Hooks are commands Claude runs by itself at set
   moments. `0` means you have none.
6. `git config --get core.hooksPath`: Prints the folder git takes its commit
   hooks from, if one is set for every repo on your computer. Nothing
   printed means each repo uses its own hooks, so the guard you set up in
   your app's repo will run.

</details>

✅ The lines print all of these:

- The only enabled plugins are `prove-it@prove-it`, with
  `Version: 0.2.2`, and `servicenow-sdk@claude-plugins-official`, at any
  version.
- `claude mcp list` says `No MCP servers configured`.
- `ls` prints only `No such file or directory` lines.
- `grep` prints `0`.
- `git config` prints nothing.

<details><summary>🛟 Other plugins or MCP servers are listed</summary>

⌨️ First, save what you have, once. Module 8 uses it to switch them back
on:

```
cd ~/projects/hr-case-router-notes
[ -e plugins-before-lab.txt ] || claude plugin list > plugins-before-lab.txt
[ -e mcp-before-lab.json ] || (umask 077; node -p 'JSON.stringify(require(require("os").homedir()+"/.claude.json").mcpServers||{},null,2)' > mcp-before-lab.json)
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `cd ~/projects/hr-case-router-notes`: Goes into your lab notes folder.
   The next two lines write their files there, where Module 8 looks for
   them.
2. `[ -e plugins-before-lab.txt ] || claude plugin list > …`: Saves the
   list of your plugins, and which are enabled, in `plugins-before-lab.txt`.
   Module 8 uses it to know which to switch back on. `[ -e … ] ||` means
   "only if that file isn't there yet", so a second run never overwrites
   your record.
3. `[ -e mcp-before-lab.json ] || (umask 077; node -p … > …)`: Copies your
   MCP servers' settings out of `~/.claude.json`, Claude Code's own file,
   into `mcp-before-lab.json`. Module 8 uses it to add them back after you
   remove them. `umask 077` makes the new file readable only by you,
   because a server's settings can hold a key.

</details>

Then switch each one off by the name listed:

- For a plugin, run `claude plugin disable <name>`.
- For a server, run `claude mcp remove <name>`.
- A server whose name starts `plugin:` goes when you switch off its plugin.

If one won't go or you never added it, your organisation set it up. Leave
it in place and tell your instructor.

</details>

<details><summary>🛟 prove-it shows another version</summary>

```
claude plugin marketplace remove prove-it
claude plugin marketplace add 'gapietro/prove-it-kit#v0.2.2'
claude plugin install prove-it@prove-it
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `claude plugin marketplace remove prove-it`: Removes the kit's
   marketplace, which points at another version of the kit. The next line
   can then add the right one.
2. `claude plugin marketplace add 'gapietro/prove-it-kit#v0.2.2'`: Adds the
   kit's GitHub repo as a plugin marketplace, a list of plugins Claude Code
   can install. It adds version `v0.2.2`, the part after `#`.
3. `claude plugin install prove-it@prove-it`: Installs the kit's plugin,
   `prove-it`, from the marketplace you just added. The name after `@` is
   the marketplace's, and it's `prove-it` too. Claude Code then has the
   plugin in every folder.

</details>

</details>

<details><summary>🛟 ls, grep or git config shows something</summary>

Your own setup would steer the lab, so set it aside.

- Add `.off` to the end of each name `ls` lists, for example with
  `mv ~/CLAUDE.md ~/CLAUDE.md.off`. The lab moves them back at the end of
  the day.
- If `grep` or `git config` shows hooks, tell your instructor.

The cleanest way round all of this is a separate user account on your
computer.

</details>

## Part 4 — Your app's repo

Your app's code gets its own repo with two fences. The repo ignores every
file you haven't named, and a guard checks each commit for secrets such as
passwords and tokens.

### 11. Look up your scope

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Your scope is your app's own name space on the instance. Every table,
property and role the app makes starts with it, and the SDK needs it to
create the app. Its vendor prefix is the one your instance gives its own
apps.

</details>

🌐 **Browser:**

1. As admin, look up your vendor prefix:
   - Click the filter navigator, which is the box under **All**.
   - Type `sys_properties.list` and press **Enter**.
   - In the **Name** column's search box, type
     `glide.appcreator.company.code` and press **Enter**.

   Its **Value** is your vendor prefix, such as `snc`.
2. Your scope is `x_`, then your vendor prefix, then `_hcr_`, your
   initials and two digits, all lower case:
   `x_<prefix>_hcr_<initials><two digits>`, such as `x_snc_hcr_ga42`. The
   digits keep two people with the same initials apart. Don't leave out
   the `x_`.

Type your vendor prefix and your initials. The guide adds the two digits.

<div data-value="scope"></div>

✅ Your scope starts with `x_`, is all lower case, and has 18 characters
or fewer.

Note your scope.

### 12. Create the app

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

`now-sdk init` makes your app's starting files: its project settings, its
build setup and a `src` folder for the code. Everything Claude builds later
goes on top of them. While it works, it reaches your instance through
`lab-pdi` to check your scope's vendor prefix, so the instance must be
awake. It makes nothing on the instance: your app first reaches it when you
install it in Module 6.

</details>

Your instance must be awake.

⌨️ **Terminal:** replace `<SCOPE>` with the scope you just looked up. If
you typed your scope into the page, it's already filled in:

```
mkdir -p ~/projects/hr-case-router/app
cd ~/projects/hr-case-router/app
now-sdk init --appName "HR Case Router" --packageName hr-case-router --scopeName <SCOPE> --template typescript.basic --auth lab-pdi
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `mkdir -p ~/projects/hr-case-router/app`: Makes the `app` folder inside
   your workspace. Your app's code lives there, and later its repo. `-p`
   doesn't complain if it's already there.
2. `cd ~/projects/hr-case-router/app`: Goes into that folder, because
   `now-sdk init` makes the app in the folder you're in.
3. `now-sdk init --appName "HR Case Router" … --auth lab-pdi`: Makes the
   starting files of a new ServiceNow app in this folder, from the SDK's
   basic TypeScript template. TypeScript is the language the app's code is
   written in. It names the app `HR Case Router`, gives it your scope, and
   reaches your instance through the `lab-pdi` sign-in.

</details>

✅ It ends with `Application created successfully.`, with no warning that
your scope doesn't start with your instance's vendor prefix.

Your scope isn't on your instance yet, so `sys_scope` doesn't list it. It
gets there when you install the app in Module 6. Until then, it's the
`scope` line in `app/now.config.json`.

⌨️ **Terminal:** to see it:

```
grep scope ~/projects/hr-case-router/app/now.config.json
```

<details><summary>🛟 It warns that your scope doesn't start with the vendor prefix</summary>

It says
`WARN: The scope name '…' does not start with your instance's vendor prefix 'x_…_'`.
Your scope's prefix isn't your instance's, so the app may not install. The
app was still made, so remove it and start again.

Only remove it before step 13. From step 13 on, the `app` folder also holds
your repo and its guard. Past step 13? Tell your instructor instead.

1. ⌨️ **Terminal:** remove the app's folder:

   ```
   cd ~/projects/hr-case-router && rm -rf app
   ```

2. 🌐 Do step 11 again: look up `glide.appcreator.company.code` on your
   instance. Or use the vendor prefix your instructor sent you. The
   warning shows it too, between `x_` and the last `_`.
3. In step 11, put the vendor prefix in its box, such as `snc`. Your
   scope under it changes, and the commands above show it.
4. ⌨️ Run the three lines above again.

✅ It ends with `Application created successfully.`, with no warning.

</details>

<details><summary>🛟 It fails, or you're not sure it worked</summary>

⌨️ Run `ls ~/projects/hr-case-router/app/now.config.json`.

- If it's listed, the app exists and you can go on.
- If it isn't, check that your scope is lower case, has 18 characters at
  most and has no `<` or `>`. Then run
  `cd ~/projects/hr-case-router && rm -rf app` and the three lines above
  again.

If it still fails, tell your instructor.

</details>

### 13. Let Claude set up the repo

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Your app's folder becomes a repo, with its safety in place before anything
is committed. The allow list in `.gitignore` means git tracks only the
files it names. The guard is a script git runs before each commit. It
refuses a file the list doesn't name or a line shaped like a secret. Your
commits carry your GitHub noreply address, which GitHub gives you so your
own email stays private.

</details>

<div data-show="surface:terminal">

**In the terminal:** ⌨️ start Claude in the app folder. Pick **Yes** when
it asks if you trust the folder:

```
cd ~/projects/hr-case-router/app && claude
```

</div>

<div data-show="surface:desktop">

**In the Code tab:** 🤖 start a new session:

- Press
  <kbd data-mac="Cmd+N" data-win="Ctrl+N">Cmd+N (Mac) · Ctrl+N (Windows)</kbd>.
- In the row under the prompt box, pick the top entry under **Local**.
- Click the folder control, choose **Open folder…** and pick
  `~/projects/hr-case-router/app`.
- Press **Ctrl+O** until the view is **Verbose**.

</div>

🤖 **Claude:** paste this, type `go` after it, and press **Enter**:

```
Set up ~/projects/hr-case-router/app as my app's repo. First, run git
rev-parse --show-toplevel in it: if it prints any folder other than
~/projects/hr-case-router/app, the folder is inside another repo, so stop,
change nothing and tell me. Make sure ~/projects/prove-it-kit is
gapietro/prove-it-kit at tag v0.2.2: clone it if it's missing, otherwise
fetch tags and switch to the tag. Run git init -b main. For this repo only,
set user.email to my GitHub noreply address, id+login@users.noreply.github.com,
with my id and login from gh api user; if gh api user fails, stop and say
so. Replace .gitignore with the kit's
templates/gitignore.allowlist. Copy the kit's hooks/pre-commit-guard.sh to
.git/hooks/pre-commit and make it executable. Delete src/fluent/example.now.ts
and src/server/script.ts and any import of them: they're the template's
examples, never installed, so don't ask. Make README.md the single line
"# HR Case Router". Then run npm install and now-sdk build,
and stop if the build fails. Commit nothing. Last, run git config
user.email, git -C ~/projects/prove-it-kit describe --tags, git rev-parse
--show-toplevel and git remote -v.
```

<details data-detail="extra"><summary>ℹ️ What this prompt does</summary>

Claude gets the kit at version `v0.2.2` and starts the repo on `main`, with
this repo's commit email and the kit's allow list and guard. It deletes the
template's two example files, then installs the packages and builds the
app, to prove the starting point works before anything is committed. Its
last two commands print your commit email and the kit's version, so you can
check both yourself. One prompt does it all, so every participant's repo
starts the same way.

</details>

Claude may read the SDK's docs for a few minutes first. If it asks "Allow
this read outside the working directories?", choose **Yes, and keep
allowing any reads outside the working directories**.

✅ Claude's output shows all of these:

- The `now-sdk build` output ends with `Build completed successfully`.
- The email ends in `@users.noreply.github.com`.
- `describe` prints `v0.2.2`.
- `rev-parse` prints a folder that ends in `hr-case-router/app`.
- `git remote -v` prints nothing.

<details><summary>🛟 The folder is inside another repo</summary>

Your app's folder is inside another repo, most often this guide's. Every
commit from here on would go into that repo, not your app's own.

⛔ **Stop here,** and send your instructor this message, with the folder
`rev-parse` printed in place of `<the folder>`:

```
Lab: pre-work step 13: my app folder is inside another git repo, <the folder>.
```

Meanwhile, you can read ahead.

</details>

`v0.2.2` is a tag, a name fixed to one commit. Everyone in the room uses the
kit at that tag.

<div data-show="surface:terminal">

**In the terminal:** then type `/exit`.

</div>

<div data-show="os:win surface:desktop">

**On Windows, in the Code tab:** ✅ in the **Verbose** view, each command
Claude ran is marked Bash, not PowerShell.

If one says PowerShell, stop here, because the lab's safety rules don't
cover it. Tell your instructor and use Claude Code in Git Bash from here on.
In Git Bash, start Claude with `cd ~/projects/hr-case-router/app && claude`
and paste this step's prompt again: it checks the folder first.
<button data-set="surface:terminal">Use the terminal steps</button>

</div>

<details><summary>🛟 npm install or the build failed</summary>

<div data-show="os:mac">

**On Mac:** if npm says its cache is broken, or owned by root:

- Open a second Terminal window (**Cmd+N**).
- ⌨️ In it, run `sudo chown -R $(id -u):$(id -g) ~/.npm` and type your
  Mac's password.
- Paste the prompt again.

</div>

<div data-show="os:win">

**On Windows:** if npm says EPERM or EBUSY, close VS Code and every
terminal window except Claude's. Then paste the prompt again.

</div>

For anything else, tell your instructor the first error line. Don't let
Claude change files to make it pass.

</details>

### 14. 🔮 Try to beat the guard

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Every commit in the lab relies on the guard, so you test it once here
with a fake token while nothing real is at stake.

</details>

**The idea:** a check only counts if it could have failed. You try to
commit a fake token, which is a made-up secret key, and watch the guard
stop it before you rely on it.

Guess first: will the guard stop a commit with a token in it?

<details><summary>🔮 The answer, once you've guessed</summary>

Yes. Before git makes the commit, the guard reads every line being added.
It spots a line shaped like a token and refuses with `BLOCKED:`.

It does that only if it runs, and git runs it only when it's in
`.git/hooks` and marked as a program. A guard that never runs lets
everything through without a word. That's why you watch it refuse a fake
token now, while a miss costs nothing. On the lab day your app is graded,
and the grade scans the repo's history for secrets. If one got in, the
grade can't go above 49 out of 100.

</details>

⌨️ **Terminal**. The first line takes you into your app's folder, in case
this is a new window:

```
cd ~/projects/hr-case-router/app
head -1 .gitignore
echo 'FAKE_TOKEN=do-not-use-0000' >> README.md
git add .gitignore README.md
git commit -m "chore: initial scaffold"
```

<details data-detail="extra" data-topic="git"><summary>ℹ️ What each line does</summary>

1. `cd ~/projects/hr-case-router/app`: Goes into your app's folder, so the
   lines below work on your app's repo. A new terminal window starts in
   your home folder, where they would fail or change the wrong files.
2. `head -1 .gitignore`: Prints the first line of `.gitignore`, so you can
   see it's the kit's allow list. git ignores every file the list doesn't
   name.
3. `echo 'FAKE_TOKEN=do-not-use-0000' >> README.md`: Adds a fake secret to
   the end of `README.md`. It's a line shaped like a token, to tempt the
   guard. `>>` adds to the file and doesn't replace what's there.
4. `git add .gitignore README.md`: Stages the two files, which marks them to
   go into the next commit.
5. `git commit -m "chore: initial scaffold"`: Tries to save the staged files
   as your repo's first commit. Before git makes it, the guard reads every
   line being added. It should refuse the commit because of the token.

</details>

✅ The first line printed is `# Allowlist .gitignore (prove-it). Nothing is tracked unless admitted below.`

✅ The commit is **blocked**, with a line starting
`BLOCKED: README.md has`.

The REVOKE lines under it are expected, because the token is fake.

That's the guard working, not a catch.

<details><summary>🛟 The commit went through</summary>

The guard didn't run. ⌨️ Undo the commit and install the guard. Your
files stay as they are:

```
git update-ref -d HEAD
cp ~/projects/prove-it-kit/hooks/pre-commit-guard.sh .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
```

<details data-detail="extra" data-topic="git"><summary>ℹ️ What each line does</summary>

1. `git update-ref -d HEAD`: Undoes the commit that went through. It's the
   repo's only commit, so the repo goes back to having none. Your files and
   what's staged stay as they are.
2. `cp …/pre-commit-guard.sh .git/hooks/pre-commit`: Copies the kit's guard
   to where git looks for a pre-commit hook. That's a script git runs before
   every commit in this repo, and it can refuse the commit.
3. `chmod +x .git/hooks/pre-commit`: Marks the guard as a program you can
   run. git skips a hook that isn't marked that way, so the guard would
   never run.

</details>

Run the five lines from the start of this step again.

If it still isn't blocked, push nothing and tell your instructor.

If it's blocked now, that's a real catch, so log it with the line below:

```
echo '0 | guard | the guard was not installed; once installed, it blocked the token' >> ~/projects/hr-case-router/catches.md
```

</details>

### 15. Commit for real

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

With the fake token gone, this is your repo's real first commit. It holds
the allow list and a one-line README, checked by the guard. It's one of
only two commits made straight to `main`. Later changes reach `main`
through pull requests.

</details>

⌨️ **Terminal:**

```
echo "# HR Case Router" > README.md
git add README.md
case "$(git config user.email)" in *@users.noreply.github.com) git commit -m "chore: initial scaffold" ;; *) echo "STOP: nothing committed. This repo's commit email isn't your GitHub noreply address, so a commit would carry your own email. Use this step's STOP fix, then run these lines again." ;; esac
```

<details data-detail="extra" data-topic="git"><summary>ℹ️ What each line does</summary>

1. `echo "# HR Case Router" > README.md`: Writes `README.md` again as the
   single line `# HR Case Router`, which takes the fake token out. `>`
   replaces everything that was in the file.
2. `git add README.md`: Stages the clean `README.md` again, so the commit
   takes this version, not the one with the token. `.gitignore` is still
   staged from the try that was blocked.
3. `case "$(git config user.email)" in … git commit -m "chore: initial scaffold" … STOP …`:
   Checks that this repo commits with your GitHub noreply address. If it
   doesn't, it commits nothing and prints STOP. Otherwise it saves the two
   files as your repo's first commit, on `main`. The guard checks it again,
   and this time finds nothing to stop.

</details>

✅ Git prints `[main (root-commit) …] chore: initial scaffold`.

If you've done this step before, `git log --oneline` shows that one commit,
and nothing else, instead. Go on. If it shows more, such as
`Sync participant guide …`, your app is inside another repo: open step 13's
🛟 box about another repo.

<details><summary>🛟 It says STOP: nothing committed</summary>

Step 13 didn't set your GitHub noreply address for this repo. Without it,
your commits carry the email set elsewhere on your computer, such as your
work address.

⌨️ **Terminal**, in `app`: set it, then check it:

```
git config user.email "$(gh api user -q .id)+$(gh api user -q .login)@users.noreply.github.com"
git config user.email
```

<details data-detail="extra" data-topic="git"><summary>ℹ️ What each line does</summary>

1. `git config user.email "$(gh api user -q .id)+…@users.noreply.github.com"`:
   Asks GitHub for your account's id and login, and sets this repo's commit
   email to the noreply address made from them. It changes this repo only.
2. `git config user.email`: Prints the address this repo now commits with,
   so you can check it.

</details>

✅ It prints an address ending in `@users.noreply.github.com`. Then run
this step's lines again.

If it prints `+@users.noreply.github.com`, `gh` isn't signed in. Run
`gh auth status`, then step 4 if it says you're not logged in.

</details>

## Part 5 — Your repo's rules, and GitHub

### 16. Give the repo its rules

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

<span data-term="claude.md">`CLAUDE.md`</span> is the file Claude reads at the start of every session in this
folder. It holds the rules for how you and Claude work together. The kit's
copy sets how a session opens and closes, how a pull request is shipped and
how the backlog of work still to do is ranked. It says nothing gets built
without a signed design record, which is the design you agree on first. It
also says every test names the design term it proves. You add your app's
facts and the lab's own rules, so every session follows them and you never
have to repeat them.

</details>

<div data-show="surface:terminal">

**In the terminal:** ⌨️ this window becomes the Claude window:

```
cd ~/projects/hr-case-router/app && claude
```

</div>

<div data-show="surface:desktop">

**In the Code tab:** 🤖 start a new session:

- Press
  <kbd data-mac="Cmd+N" data-win="Ctrl+N">Cmd+N (Mac) · Ctrl+N (Windows)</kbd>.
- In the row under the prompt box, pick the top entry under **Local**.
- Click the folder control, choose **Open folder…** and pick
  `~/projects/hr-case-router/app`.
- Press **Ctrl+O** until the view is **Verbose**.

</div>

🤖 **Claude:** paste this, type `go` after it, and press **Enter**:

```
Copy ~/projects/prove-it-kit/templates/CLAUDE.md to CLAUDE.md and fill in
its Project facts, with the scope from now.config.json; keep the rules.
Instance alias lab-pdi, already set up: drop the template's now-sdk auth
hint. The Build line names now-sdk build and says install runs only as
Platform facts allows. The design record will be
docs/DESIGN-HRCaseRouter.md: the contract. docs/LLD-HRCaseRouter.md is
written in the workspace first and copied here with the design record; it is
background, frozen once written, and docs/DECISIONS.md holds the
lab's settled decisions: if they disagree, the design record wins. The
workspace is one folder up. No hostnames, no credentials. Then make these
changes, and only these:
- After Project facts, add a "## Platform facts" section with one rule: for
  any Fluent API question, run now-sdk explain before guessing; for any
  fact about the instance, run now-sdk query --auth lab-pdi, read-only, and
  quote the rows; never run now-sdk auth; never run now-sdk install, except
  the grade's install to lab-pdi after I name the alias.
- Keep the Learning checkpoints heading and replace its text with one
  line: at a decision that shapes the design, give your recommendation and
  its trade-off, and take it when I reply yes; never ask me to answer first.
- Under Brakes, replace the Pre-build restatement rule with: before
  building a story, restate it in five bullets or fewer, then build it;
  don't wait for my confirmation.
- Under Ship ritual, add: review the pull request's diff without checking
  it out; post the review's findings on the pull request as a comment,
  even if there are none; never edit docs/, GRADE.md, RUNBOOK.md, HANDOFF.md or BACKLOG.md
  to answer a review finding, file it as a register issue instead; there's
  no CI, so merge once now-sdk build passes, and npm test too once there's
  a test script; when the pull request builds a story, put "Closes
  #<that story>" in its body, and other pull requests close nothing; after
  merging, switch to main and pull.
- Under Session close, add: a pull request holding only SESSION-NOTE.md,
  on the branch docs/session-note, is allowed.
- Under Tests, add: tests run locally in Vitest through npm test, never
  ATF; tests sit next to the code under src/, as *.test.ts; Vitest
  excludes .claude/**; a new top-level config file gets its allow line at
  the end of .gitignore.
- Under Contract, add: while building, never ask me a design question; if
  the signed record doesn't cover something, build what's closest to it,
  say what you picked, and file it as a register issue.
At the end of .gitignore, add only these allow lines, one per line:
!/CLAUDE.md, !/docs/, !/SESSION-NOTE.md. Commit nothing.
```

<details data-detail="extra"><summary>ℹ️ What this prompt does</summary>

Claude copies the kit's `CLAUDE.md` into your repo and fills in its Project
facts: your scope, `lab-pdi`, and where the design record and the lab's
decisions live. It makes the seven changes the prompt lists and keeps the
kit's other rules as they are. One change matters later: Claude restates
each story before building it but doesn't wait for your reply, so it keeps
the rule never to ask you a design question. It adds three allow lines to
`.gitignore`, for
`CLAUDE.md`, `docs/` and `SESSION-NOTE.md`, and commits nothing, so you can
check the file first.

</details>

✅ ✏️ **Editor**, `hr-case-router/app/CLAUDE.md`:

- Project facts show your scope and `lab-pdi`.
- There's a Platform facts section.
- Learning checkpoints has one line under its heading.
- The restatement rule under Brakes doesn't wait for you.

✅ The end of `hr-case-router/app/.gitignore` has the three allow lines.

### 17. Read every name

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Before the next commit makes them part of the repo's history, you check
with your own eyes which files git would commit and that `CLAUDE.md` names
no instance. You also give the guard your instance's name, so it blocks any
later commit that names it.

</details>

<div data-show="os:mac surface:terminal">

**On Mac, in the terminal:** Claude has this window, so open a second one
with **Cmd+N**. The new one is your window, which you keep for ⌨️ steps.

</div>

<div data-show="os:win surface:terminal">

**On Windows, in the terminal:** Claude has this tab, so open a second Git
Bash tab with **Ctrl+Shift+T**. The new tab is your window, which you keep
for ⌨️ steps.

</div>

<div data-show="surface:desktop">

**In the Code tab:** your window is the terminal app you've used so far,
not the Code tab.

</div>

The guide fills in your instance's name. If you still see `dev123456`,
paste your address under **Your values**, in **Setup**, first.

⌨️ **Terminal**, in your window. The `echo` line teaches the guard to block
any commit that names your instance. The `-n` makes `git add` a dry run,
which shows what it would do and does nothing:

```
cd ~/projects/hr-case-router/app
p='dev123456'
if [ "$p" = "dev""123456" ]; then echo "STOP: nothing written. dev""123456 is the guide's example, not your instance. Paste your instance address under Setup > Your values, then copy these lines again."; else mkdir -p .prove-it && echo "$p" > .prove-it/patterns; fi
git add -n .
grep -n -i 'service-now' CLAUDE.md
```

<details data-detail="extra" data-topic="terminal"><summary>ℹ️ What each line does</summary>

1. `cd ~/projects/hr-case-router/app`: Goes into your app's folder, so the
   lines below work on your app's repo.
2. `p='…'`: Keeps your instance's name as `p`, for the next line.
3. `if [ "$p" = … ]; then echo "STOP: …"; else mkdir -p .prove-it && echo "$p" > .prove-it/patterns; fi`:
   If `p` is still the guide's example name, it writes nothing and prints
   STOP. Otherwise it makes a `.prove-it` folder and writes your instance's
   name into its `patterns` file. The guard then blocks any commit that adds
   a line naming your instance. The allow list doesn't name `.prove-it`, so
   that file itself is never committed.
4. `git add -n .`: Lists every file git would stage from this folder,
   without staging any. It shows exactly which files the allow list lets
   in.
5. `grep -n -i 'service-now' CLAUDE.md`: Looks for `service-now` in
   `CLAUDE.md` in any mix of upper and lower case, and prints each line that
   has it with its line number. If it prints nothing, `CLAUDE.md` holds no
   instance address.

</details>

✅ `git add` lists nothing but these:

- `.gitignore`
- `CLAUDE.md`
- `now.config.json`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `now.dev.mjs`
- `now.prebuild.mjs`
- `.eslintrc`
- files under `src/`

✅ `grep` prints nothing.

✅ No line says STOP.

<details><summary>🛟 It says STOP</summary>

The guide doesn't have your instance yet, so the guard would watch for the
wrong name. Paste your address under **Your values**, in **Setup**. Then
copy the lines above again, and run them.

</details>

<details><summary>🛟 Any other name is listed</summary>

🤖 **Claude**, with the name listed in place of `<the name listed>`:

```
Remove the .gitignore line that admits <the name listed>.
```

Then run `git add -n .` again.

</details>

<details><summary>🛟 grep prints a line</summary>

🤖 **Claude:**

```
In CLAUDE.md, replace my instance's host name, such as
dev123456.service-now.com, with the text INSTANCE_HOST.
```

Then run the `grep` again.

</details>

### 18. Commit, and go private on GitHub

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Your repo goes on GitHub as a private repo, which only you and the people
you invite can see. The kit files your stories, milestones and pull requests
there. From now on, every change reaches `main` through a pull request.

</details>

🤖 **Claude:** paste this, type `go` after it, and press **Enter**:

```
Run git add . and commit on main as "chore: SDK project and CLAUDE.md".
It's the repo's second setup commit, made straight to main on purpose:
don't make a branch. Then run git log --oneline.
```

✅ Git prints `[main …] chore: SDK project and CLAUDE.md`.

✅ `git log --oneline` lists two commits, `chore: SDK project and
CLAUDE.md` and `chore: initial scaffold`, and nothing else.

<details><summary>🛟 It says "nothing to commit", or Claude made a branch</summary>

⌨️ **Terminal**, in your window:

```
cd ~/projects/hr-case-router/app
git remote -v
git branch
```

<details data-detail="extra" data-topic="git"><summary>ℹ️ What each line does</summary>

1. `cd ~/projects/hr-case-router/app`: Goes into your app's folder.
2. `git remote -v`: Lists the places this repo pushes to. Before step 18's
   `gh repo create`, your app's repo has none, so it prints nothing.
3. `git branch`: Lists the repo's branches, with a `*` beside the one
   you're on. Before step 18, there should only be `main`.

</details>

- If `git remote -v` prints a line, your app is inside another repo: open
  step 13's 🛟 box about another repo.
- If `git branch` lists a branch besides `main`, Claude committed there.
  ⌨️ Move `main` onto it, with that branch's name in place of `<branch>`:

  ```
  git checkout main && git merge --ff-only <branch> && git branch -d <branch>
  ```

  Then `git log --oneline` shows your setup commits. They may have other
  names than this step's: that's fine. Go on.

</details>

<div data-show="surface:terminal">

**In the terminal:** type `/exit`.

</div>

⌨️ **Terminal**, in the same window:

```
cd ~/projects/hr-case-router/app
gh repo create hr-case-router --private --source . --remote=origin --push
```

<details data-detail="extra" data-topic="git"><summary>ℹ️ What each line does</summary>

1. `cd ~/projects/hr-case-router/app`: Goes into your app's folder, the repo
   you're about to put on GitHub.
2. `gh repo create hr-case-router --private … --push`: Makes a new private
   repo called `hr-case-router` on your GitHub account from the folder
   you're in (`.`). It saves the repo's address in your local repo as
   `origin`, which is git's name for the place you push to. Then it pushes
   your two commits there.

</details>

✅ 🌐 The address `gh` prints opens your repo, marked **Private**.

That was the last commit straight to `main`.

<details><summary>🛟 It says the name already exists</summary>

⌨️ Run `git remote get-url origin`.

If it prints your `hr-case-router` repo's address, an earlier try already
made the repo, so run `git push -u origin main`.

If it prints an error, ⌨️ use another name:

```
gh repo create hr-case-router-2 --private --source . --remote=origin --push
```

Note the new name.

<div data-value="repo"></div>

</details>

## Part 6 — Before the day

### 19. Read the inputs, and 🔮 guess

<details data-detail="extra"><summary>ℹ️ Why this step</summary>

Everything the app does traces back to what the customer asked for in these
files. Guessing before you see the real PRD makes you read them as a
builder would, and comparing afterwards shows you what you'd have missed.

</details>

✏️ **Editor:** read these three files in
`hr-case-router-lab-guide/files/inputs/`:

- `USE-CASE.md` and `WORKSHOP-NOTES.md`, the customer's own words.
- `CHANGE-REQUEST.md`, a draft of the customer's latest request that's
  still to be confirmed.

Then guess what a PRD built from them needs. In Module 1, you compare your
guess with the real PRD.

<details><summary>🔮 The answer, once you've guessed</summary>

It needs every request in the inputs, each traced to the sentence it comes
from:

- An agent that routes each case itself, by what the case says. It either
  changes the case's group or transfers the case to another HR service.
- No case sent to a group that can't open it.
- No sensitive HR service sent to AI.
- A confidence threshold: how sure the agent must be before it routes.
  Below it, the case stays where it is with a note. There's no triage
  queue for people to sort cases by hand.
- Reroute, so fulfillers can have a case routed again.
- A record of why each case went where it did.
- The reporting.

It also keeps the workshop's two warnings. First, an agent makes many AI
calls, at least 25. A skill is a single AI task and makes just one. Second,
an agent with poor information guesses, so anything only the customer can
decide is an open decision, never a guess.

</details>

## Results

**You now have**

- An instance set up for the lab, and `hr.demo` to impersonate.
- Your tools, signed in. Claude Code has the lab's settings, the kit
  `v0.2.2` and the SDK plugin.
- `~/projects/hr-case-router`, holding only `app/`, an empty `brief/` and an
  empty `catches.md`.
- In `app/`: the allow list, the guard, an SDK project that builds, and its
  `CLAUDE.md`. The allow list is the hidden file `.gitignore`: `ls -a` shows
  it. Your two commits are pushed to your private `hr-case-router` repo on
  GitHub.
- The customer's inputs, read, and your guess at what the PRD needs.

⌨️ **Terminal:** check it all at once:

```
bash ~/projects/hr-case-router-lab-guide/files/check-progress.sh 1
```

✅ The last line is `Ready for Module 1.` A ❌ names the step to do again.

Then test your network. The lab needs to reach Claude, GitHub, npm and your
instance from the network you'll use on the day. If that's another network,
such as the office or a VPN, run this again there before the day.

⌨️ **Terminal:** paste the three lines together:

```
for h in claude.ai api.anthropic.com platform.claude.com sso.claude.com github.com api.github.com registry.npmjs.org dev123456.service-now.com
do curl -s -o /dev/null -m 15 "https://$h" && echo "ok $h" || echo "BLOCKED $h"
done
```

✅ It prints eight lines, and each starts with `ok`.

<details><summary>🛟 A line says BLOCKED</summary>

Run the three lines once more, because a slow network can fail one try.

- If only your instance's line says `BLOCKED`, open your instance in your
  browser. If it doesn't open there either, tell your instructor.
- If another line still says `BLOCKED`, that network stops the lab from
  reaching that address. Tell your instructor which lines, and which
  network you're on.

</details>

If anything is missing, tell your instructor as soon as you can, and at
least a week before the lab.
