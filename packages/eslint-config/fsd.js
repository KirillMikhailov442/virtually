const publicApiFolders = ["types", "model", "api", "hooks", "lib"];
const entitiesPublicApiFolders = [
  "types",
  "ui",
  "model",
  "api",
  "hooks",
  "lib",
];
const layerOrder = [
  "app",
  "pages",
  "widgets",
  "features",
  "entities",
  "shared",
];

const publicApiPatterns = [
  {
    regex: `^@(app|pages|widgets|features)/[^/]+/(?!${publicApiFolders.join("$|")}$).*`,
    message:
      "Импорты допустимы только из корня слайса или его публичных папок: types, model, api, hooks, lib.",
  },
  {
    regex: `^@entities/[^/]+/(?!${entitiesPublicApiFolders.join("$|")}$).*`,
    message:
      "Импорты из entities допустимы только из корня слайса или его публичных папок.",
  },
  {
    regex: "^@shared/(?!icons/)[^/]+/.*",
    message:
      "Импорты из shared допустимы только из его публичных папок первого уровня.",
  },
];

const restrictLayers = (
  layers,
  message = "Нижний слой не может импортировать код из вышестоящего слоя.",
) => ({
  regex: `^@(${layers.join("|")})(?:/|$)`,
  message,
});

export const noRestrictedImports = (patterns = []) => [
  "error",
  {
    patterns: [...publicApiPatterns, ...patterns],
  },
];

export const fsdLayers = ({ dirs }) =>
  layerOrder.flatMap((layer, index) => {
    const dir = dirs[layer];
    if (!dir) {
      return [];
    }
    const forbidden = layerOrder.slice(0, index);
    return [
      {
        files: [`${dir}/**/*.{ts,tsx}`],
        rules: {
          "no-restricted-imports": noRestrictedImports([
            restrictLayers(forbidden),
          ]),
        },
      },
    ];
  });

export const fsdBarrels = () => ({
  files: ["**/index.ts"],
  rules: {
    "no-restricted-syntax": [
      "error",
      {
        selector:
          "Program > :not(ExportNamedDeclaration):not(ExportAllDeclaration)",
        message: "index.ts должен содержать только реэкспорты public API.",
      },
      {
        selector: "ExportNamedDeclaration[source=null]",
        message:
          "Объявления и локальные экспорты вынесите в именованные файлы; index.ts — только для реэкспортов.",
      },
    ],
  },
});

export const fsdWorkspace = ({ files, forbid }) => ({
  files,
  rules: {
    "no-restricted-imports": noRestrictedImports([
      restrictLayers(
        forbid,
        "Workspace-пакет не может импортировать внутренние модули приложения.",
      ),
    ]),
  },
});
