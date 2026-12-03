# Ejercicio — interface Producto

## De dónde partimos

En la demo acabas de ver cómo se define una `interface` en TypeScript para describir la forma de un objeto y cómo el editor detecta errores de tipos en tiempo real.
Ahora te toca aplicarlo tú solo con un contexto nuevo: un catálogo de productos de tienda online.

---

## Tu objetivo

Definir la `interface Producto`, tipar un objeto con ella y corregir los 2 errores que están sembrados a propósito en la plantilla.
Cuando termines, `npx tsc --noEmit` pasará sin errores y podrás ver los productos en la terminal.

---

## Archivos

- **Trabaja aquí:** `clase-1-interface/ejercicio/inicio.ts`
  Al abrir el archivo, **borra la primera línea** (`// @ts-nocheck`) para que el editor y el compilador te muestren los errores que debes resolver.
- **Referencia (solo si te bloqueas del todo):** `clase-1-interface/ejercicio/solucion.ts`

---

## Pasos

1. **Borra `// @ts-nocheck`** de la primera línea de `inicio.ts`.
   En cuanto lo hagas, el editor y `npx tsc --noEmit` empezarán a señalar los errores.

2. **Completa la `interface Producto`** en el hueco marcado con `// TODO`.
   La interface debe tener estos campos:

   | Campo        | Tipo      | Obligatorio |
   |--------------|-----------|-------------|
   | `id`         | `number`  | Sí          |
   | `nombre`     | `string`  | Sí          |
   | `precio`     | `number`  | Sí          |
   | `disponible` | `boolean` | Sí          |
   | `descripcion`| `string`  | **No**      |

3. **Identifica y corrige los 2 errores sembrados** en el objeto `teclado`.
   TypeScript te los señalará con subrayado rojo. Hay uno de tipo y uno de nombre de propiedad.

4. **Añade un segundo producto** `const raton: Producto = { ... }` **sin** el campo `descripcion`.
   Comprueba que TypeScript no se queja: la propiedad es opcional.

5. **Añade `console.log`** para imprimir los dos productos y ejecuta el archivo con:
   ```bash
   npx tsx clase-1-interface/ejercicio/inicio.ts
   ```

---

## Pistas progresivas 💡

<details>
<summary>💡 Pista 1 — un empujón suave</summary>

En TypeScript, los campos de una `interface` siguen el formato `nombre: tipo`.
Para marcar un campo como opcional, se añade `?` justo antes de los dos puntos: `campo?: tipo`.

Fíjate bien en qué tipo de dato espera cada campo y en qué tipo de dato le estás pasando en el objeto `teclado`.
El editor te subrayará en rojo exactamente las dos líneas problemáticas.

</details>

<details>
<summary>💡 Pista 2 — más concreta</summary>

Los dos errores del objeto `teclado` son independientes:

- **Error 1 (tipo equivocado):** el valor de `precio` está entre comillas. En TypeScript `"149.99"` es un `string`, pero la interface espera un `number`. ¿Cómo se escribe un número decimal sin comillas?
- **Error 2 (typo en el nombre):** la propiedad `disponiblee` tiene una letra de más. Compárala con el nombre que definiste en la interface.

</details>

<details>
<summary>💡 Pista 3 — casi te lo doy</summary>

Para el **Error 1**, cambia el valor así (sin comillas):
```ts
precio: 149.99,   // número, no texto
```

Para el **Error 2**, el nombre correcto de la propiedad es `disponible` (una sola `e` al final).

Para el campo **opcional** en la interface, la sintaxis es:
```ts
descripcion?: string;
```
Y al crear un objeto sin ese campo, simplemente no lo incluyas. TypeScript lo acepta sin error.

</details>

---

## ✅ Sabes que terminaste cuando…

- [ ] Al borrar `// @ts-nocheck`, `npx tsc --noEmit` **no muestra ningún error**.
  ```bash
  npx tsc --noEmit
  ```
- [ ] El archivo se ejecuta sin errores y muestra los dos productos:
  ```bash
  npx tsx clase-1-interface/ejercicio/inicio.ts
  ```
- [ ] El objeto `teclado` tiene `precio` como número (sin comillas) y la propiedad se llama `disponible` (sin typo).
- [ ] El objeto `raton` (o el segundo producto que hayas creado) **no** incluye `descripcion` y TypeScript no se queja.
- [ ] No has usado `any` en ninguna parte.

---

## ⚠️ Errores comunes

1. **"Seguí con `@ts-nocheck` arriba y no veo errores"**
   Eso es exactamente lo que hace esa directiva: silencia todos los errores. Bórrala para que el compilador trabaje.

2. **`Property 'descripcion' is optional in type 'Producto' but required in type '...'`**
   Seguramente defines `descripcion` sin `?` en la interface. Añade el signo de interrogación: `descripcion?: string`.

3. **`Type 'string' is not assignable to type 'number'`**
   El valor `"149.99"` (con comillas) es texto. Escríbelo sin comillas: `149.99`.

4. **`Object literal may only specify known properties, and 'disponiblee' does not exist in type 'Producto'`**
   TypeScript no reconoce `disponiblee`. Revisa el nombre carácter a carácter: debe ser `disponible`.

5. **`Cannot find name 'Producto'`**
   La interface aún no está definida o tiene un error de sintaxis. Asegúrate de que la declaración `interface Producto { ... }` esté completa y por encima del objeto que la usa.

---

## 🚀 Reto extra (opcional)

1. **Añade un tercer producto con un campo nuevo** que no estaba en la tabla original, por ejemplo `stock: number` (la cantidad en almacén). Recuerda añadirlo también en la interface.
   Comprueba que TypeScript te obliga a incluirlo en todos los objetos donde no sea opcional.

2. **Haz que `stock` sea opcional** en la interface y crea un producto sin él. Observa que TypeScript no se queja, pero cuando intentas acceder a `raton.stock` el editor te avisa de que puede ser `undefined`.
