{
  description = "Glossa — offline-first multilingual classics reader";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      forAllSystems =
        f:
        nixpkgs.lib.genAttrs [
          "aarch64-darwin"
          "x86_64-linux"
          "aarch64-linux"
        ] (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAllSystems (
        pkgs:
        let
          deploy = pkgs.writeShellApplication {
            name = "deploy";
            runtimeInputs = [
              pkgs.bun
              pkgs.git
              pkgs.nodejs_26
              pkgs.proton-pass-cli
              pkgs.wrangler
            ];
            text = ''
              root="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
              env_file="''${DEPLOY_ENV_FILE:-$root/.env.production}"

              if [ ! -f "$env_file" ]; then
                printf 'error: %s not found\n' "$env_file" >&2
                printf 'Create it with pass:// references for CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID,\n' >&2
                printf 'R2_ACCESS_KEY_ID, and R2_SECRET_ACCESS_KEY (see README.md).\n' >&2
                exit 1
              fi

              cd "$root"
              exec pass-cli run --env-file "$env_file" -- bun run deploy:cloudflare "$@"
            '';
          };
        in
        {
          default = pkgs.mkShellNoCC {
            packages = [
              pkgs.bun
              pkgs.nodejs_26
              pkgs.proton-pass-cli
              pkgs.typescript
              pkgs.wrangler
              deploy
            ];
          };
        }
      );
    };
}
