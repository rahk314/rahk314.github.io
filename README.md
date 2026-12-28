# Rahul Kumar · Engineering portfolio

This branch contains the professional portfolio, seven project pages, and a 3D workbench. All pages, images, fonts and scripts are static. Publishing and DNS settings are unchanged.

![Featured self-stabilizing utensil](assets/photos/utensil-cad-poster.webp)

## Preview the branch

Download this branch from GitHub using **Code → Download ZIP**. Extract it and open `index.html` in a desktop browser. For a preview over HTTP, run `python3 -m http.server 8000` from the extracted folder, then visit http://localhost:8000. No build or external service is needed to view the checked-in pages. The live URL serves the published site.

## Editing

- Edit the seven case studies in `scripts/projects.js`. Keep the project slugs stable for links.
- Edit templates, experience, skills, shared navigation and metadata in `scripts/build.js`.
- Edit the interactive studies in `scripts/models.js` and controls in `scripts/viewer.js`. WebGL is optional. The case studies, evidence galleries and project links work independently of the 3D viewer.
- Edit styles in `assets/css/styles.css` and menu / gallery behavior in `assets/js/site.js`.
- Run `npm ci` then `npm run build` in a POSIX shell with Node 22+ after editing the sources. Commit both sources and generated HTML / JS. The site needs no runtime server or Pages build workflow.
- The résumé and school fabrication guide reuse the original PDFs. WebP derivatives live in `assets/photos/`. Replace the still renders there if the corresponding model design changes. Inter, IBM Plex Mono and Three.js license files accompany the assets.

## Review before release

- Confirm individual contributions on team projects. Check that the current downloadable résumé is the preferred version.
- Check V2 utensil specifications and tests. The numeric validation on this page refers to the first prototype. Add approved V2 drawings and footage when ready.
- Add the verified production count, utilization, steady-state cycle time and WIP chart. The proposed material staging change is a hypothesis.
- Check COMSOL setup and add the actual plots, boundary conditions and errors. The colored sphere is an illustration.
- Confirm the bracket baseline mass and design load case. The 3D hardware is illustrative. Add the claw machine video and assembly annotations when ready.
- Check on a real touch device. Test the menu, gallery, PDF links, workbench, and keyboard navigation before merging. Canonical and social URLs point to the eventual production domain.

## HPC shelf

The station uses 21 visible instances of eight meshes from Onshape, HPC Menstrual Shelf – Metric Units, Assembly 1. The cabinet is a single part. Hardware stays grouped by caster. Finishes and separation paths are for presentation. To refresh the geometry, export the same assembly as uncompressed GLB with Y up, medium resolution and hidden parts excluded. Run `node scripts/import-shelf.js /path/to/assembly.glb` and check the part names, placement and exploded view before committing. Only the converted mesh data is needed at runtime.

## Self-stabilizing utensil

The homepage, case study and 3D workbench use the Fusion assembly (v44), STEP export dated December 28, 2026. The 64 imported instances are grouped by subsystem for illustrative exploded motion. The browser renders tessellated CAD surfaces, not the native STEP or a dynamic stabilization simulation. To refresh, install CadQuery and NumPy in a Python environment, then run `python scripts/import-utensil.py /path/to/assembly.step assets/js`. Refresh the CAD poster and check the group assignments, framing, and exploded view before committing. Remove any outdated unused chunk files after conversion.
