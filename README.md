# Manu Raj U A · DevOps & Cloud

A React portfolio with interactive architecture diagrams, step-by-step deployment walkthroughs and a Python-generated public résumé.

![Desktop portfolio](docs/desktop.png)

<details><summary>Phone preview</summary>

<img src="docs/mobile.png" width="390" alt="Portfolio on a phone">

</details>

## Featured work

| Project | What the walkthrough covers |
| --- | --- |
| [Nexora](https://github.com/ManuRaj05/nexora) | GitHub Actions, Docker Hub, Helm and Argo CD on a previously tested Azure K3s cluster |
| [Personal Finance Tracker](https://github.com/ManuRaj05/personal-finance-tracker) | Jenkins, Terraform, Ansible and monitoring on Azure |
| [To-Do Pro](https://github.com/ManuRaj05/Todo-Pro-Aws) | Vite build, SCP transfer and manual Nginx deployment to EC2 |

The diagrams illustrate deployment steps. They do not query live clusters.

## Local development

Use Node.js 22 and Python 3. Install LibreOffice Writer with soffice on PATH when changing the résumé project selection.

```sh
npm ci
python resume.py
npm run dev
```

Run `npm run build` to generate the static site in `dist/`.

## Publishing

```mermaid
flowchart LR
  A[Push to main] --> B[GitHub Actions]
  B --> C[Python résumé generation]
  C --> D[React + Vite build]
  D --> E[Pages artifact]
  E --> F[GitHub Pages]
```

Choose GitHub Actions under Settings → Pages. The workflow runs on pushes to main or manual dispatch. Vite derives the public sharing URL from the repository name. Set SITE_URL to the full base URL with a trailing slash for a custom domain.

## Content and privacy

- Edit `profile.json` for skill groups and credential titles. Keep certificate files and IDs in Credentials.jsx aligned.
- Add entries to `projects.json` or `bots.json` with name, description, bullets, optional github and demo links, and includeInResume. An empty bots array hides the section and navigation item.
- ProjectCard.jsx renders shared interactions. Nexora.jsx and Todo.jsx supply custom walkthroughs. New entries use the basic card until a walkthrough is defined.
- Python reuses the approved one-page PDF when the project selection matches the baseline. Changed entries use the phone-free layout in resume/layout and a temporary Word file converted by LibreOffice. Review page breaks after changes.
- Keep private originals outside this repository. Review every public PDF before publishing. All repository files are public when the repository is public.
