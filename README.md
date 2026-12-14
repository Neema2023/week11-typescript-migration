# Week 9 shop, migrated to TypeScript
Student: _your name_

Live app:   |  Video: 

## Run
    npm install
    npm run typecheck
    npm run dev
    

## Types
- `src/types/product.ts`: Zod schemas and the types derived from them.
- `Product`: inferred from `ProductSchema`, so checks and types cannot drift.
- `NewProduct`: `Omit` removes the fields a new product does not have yet.
- `ProductsState`: a union, so `data` exists only on success.

## Type tests (src/type-tests.tsx)
Missing product, incomplete product, missing children, unknown action, wrong error type, id on a new product.

## Was TypeScript worth it?
Yes, I think TypeScript was worth it for my shop project. In JavaScript, it was not clear what data a product had. Now the `Product` type shows this, and the editor helps me find mistakes early. Zod checks that the data from the API is correct. My app has three states: loading, success and error. TypeScript lets me use the products only when the request is successful. The hard part is that there are more files and new things to learn. I would still use TypeScript again, especially for a bigger project.
