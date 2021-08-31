# bluejay

Bluejay (named after the bird **native** to Texas because I just needed a name)
contains all native code for the Sidekick project.

It is a native Node.JS module, meaning that we can use it from Sidekick just
like any other Node.JS dependency.

This module is not concerned with ensuring that only applications that are
supposed to have access are able to call its functions, but it is concerned
with providing functions that cannot be abused. e.g. - it would be totally fine
to expose a function to read and write from the native keychain, but it would
not be fine to expose a function to read and write arbitrary files.

## Developing

To re-compile `bluejay` and use it in the main project, simply run `nx run bluejay:build`
in the root directory.
All cargo commands will work normally in the `bluejay` directory.

remember to have rust installed locally.
