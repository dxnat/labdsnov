/**
 * Codemod for @designil/labdsnov 2.0.0: Button's `link` variant is removed.
 *
 *   buttonVariants({ variant: "link", className: "x" })  ->  textLinkVariants({ className: "x" })
 *   <Button variant="link" …>                            ->  <Button variant="ghost" …>
 *
 * and fixes the imports from "@designil/labdsnov" (adds textLinkVariants,
 * drops buttonVariants when nothing else uses it). Other options of
 * buttonVariants (size, fullWidth) only made sense for a button, so they're
 * dropped. A `variant` that isn't a plain string (e.g. a variable) is left
 * alone and listed, for a person to check.
 *
 * Run it from the app's folder, then review the diff:
 *
 *   npx jscodeshift --parser=tsx --extensions=tsx,ts,jsx,js \
 *     -t https://raw.githubusercontent.com/dxnat/labdsnov/main/codemods/2.0.0-text-link.ts src
 */
import type {
  API,
  ASTPath,
  CallExpression,
  FileInfo,
  ObjectExpression,
} from "jscodeshift"

const PACKAGE = "@designil/labdsnov"

export const parser = "tsx"

export default function transform(file: FileInfo, api: API) {
  const j = api.jscodeshift
  const root = j(file.source)
  let changed = false

  const isLinkVariant = (obj: ObjectExpression) =>
    obj.properties.some(
      (p) =>
        p.type === "ObjectProperty" &&
        p.key.type === "Identifier" &&
        p.key.name === "variant" &&
        p.value.type === "StringLiteral" &&
        p.value.value === "link"
    )

  // 1. buttonVariants({ variant: "link", … }) -> textLinkVariants({ className })
  root
    .find(j.CallExpression, { callee: { name: "buttonVariants" } })
    .forEach((path: ASTPath<CallExpression>) => {
      const [arg] = path.node.arguments
      if (!arg || arg.type !== "ObjectExpression" || !isLinkVariant(arg)) return
      const className = arg.properties.find(
        (p) =>
          p.type === "ObjectProperty" &&
          p.key.type === "Identifier" &&
          p.key.name === "className"
      )
      path.replace(
        j.callExpression(
          j.identifier("textLinkVariants"),
          className ? [j.objectExpression([className])] : []
        )
      )
      changed = true
    })

  // 2. <Button variant="link"> -> <Button variant="ghost">
  root
    .find(j.JSXOpeningElement, { name: { name: "Button" } })
    .find(j.JSXAttribute, { name: { name: "variant" } })
    .forEach((path) => {
      const value = path.node.value
      if (value?.type === "StringLiteral" && value.value === "link") {
        path.node.value = j.stringLiteral("ghost")
        changed = true
      } else if (value?.type === "JSXExpressionContainer") {
        api.report(
          `${file.path}:${path.node.loc?.start.line}: Button variant is an expression; check it can't be "link".`
        )
      }
    })

  if (!changed) return undefined

  // 3. Imports from @designil/labdsnov
  const usesButtonVariants =
    root.find(j.CallExpression, { callee: { name: "buttonVariants" } }).size() >
    0
  const usesTextLinkVariants =
    root
      .find(j.CallExpression, { callee: { name: "textLinkVariants" } })
      .size() > 0
  root
    .find(j.ImportDeclaration, { source: { value: PACKAGE } })
    .forEach((path) => {
      const specifiers = (path.node.specifiers ?? []).filter(
        (s) =>
          usesButtonVariants ||
          s.type !== "ImportSpecifier" ||
          s.imported.name !== "buttonVariants"
      )
      const hasTextLink = specifiers.some(
        (s) =>
          s.type === "ImportSpecifier" && s.imported.name === "textLinkVariants"
      )
      if (usesTextLinkVariants && !hasTextLink) {
        specifiers.push(j.importSpecifier(j.identifier("textLinkVariants")))
      }
      path.node.specifiers = specifiers
    })

  return root.toSource({ quote: "double" })
}
