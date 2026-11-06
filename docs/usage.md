# Using SurfCoder Boombox

## Quick start

Start the application using the README commands. Adjust the labelled controls, run the primary action, and inspect the result in the workspace. Local exports are downloaded only when you select an export action.

## Supported workflow

1. Local audio queue and custom stream URLs.
2. Native seek controls, volume, shuffle.
3. Local-file frequency visualizer.

## Validation and troubleshooting

Run the commands in the README. Invalid inputs produce explicit errors rather than silently changing the requested operation. Browser audio requires a user gesture; microphone apps require HTTPS or localhost and permission. For file tools, supply supported input formats and writable output directories.

## Limitations

Stream availability and formats depend on the provider. No stations or copyrighted tracks are bundled; stream requests go to the URL you choose.

Tests use synthetic fixtures. These tests do not certify hardware compatibility, real-world forecast quality, trained-model accuracy, or production suitability for every input.
