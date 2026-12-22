# Store agent skills

The Store 6 agent skills are in the Store repository, under
[plugins/store](https://github.com/MobileNativeFoundation/Store/tree/store6/plugins/store).
Use those skills. The `store6` skill in this repository is no longer maintained.

## Install the current skills

From your project directory, run the [skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add https://github.com/MobileNativeFoundation/Store/tree/store6/plugins/store
```

Select the skills that you need:

- `building-a-store6-data-layer`: add Store 6 to an app that has no Store 4 or Store 5 code.
- `migrating-to-store6`: move Store 4 or Store 5 code to Store 6.

If you installed the `store6` skill from this repository, remove it. For a global install, add `--global`:

```sh
npx skills remove store6
```

## Why the old skill does not work

The `store6` skill accepts only the documentation version in its packaged manifest. That version is
from before `6.0.0-alpha01`, so the skill cannot retrieve the current documentation.

## License

Apache-2.0. Each distributed skill includes its license and notices.
