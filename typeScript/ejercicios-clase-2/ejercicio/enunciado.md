# Ejercicio — Uniones de tipos, literales y narrowing

## De dónde partimos

En la demo acabamos de ver cómo TypeScript puede limitar un valor a un conjunto exacto de strings usando **tipos literales** (`"cargando" | "exito" | "error"`), y cómo el compilador **estrecha automáticamente** el tipo dentro de una rama `if` o `switch`. Ahora vas a poner en práctica esos tres conceptos de golpe.

## Tu objetivo

Vas a construir un mini sistema de tipos para el estado de una petición de red: definirás un tipo unión que solo admite tres valores posibles, implementarás una función que devuelva un mensaje diferente para cada estado, y escribirás otra función que se comporte distinto según si recibe un `string` o un `number`, usando `typeof` para que TypeScript te ayude.

## Archivos

- **Trabaja aquí:** `ejercicio/inicio.ts`
  - La primera línea es `// @ts-nocheck`. **Bórrala al empezar**: hasta que no la quites, tu editor y el compilador no van a mostrarte ningún error.
- **Referencia:** `ejercicio/solucion.ts` — mírala solo si llevas un buen rato bloqueado; el objetivo es que llegues tú.

## Pasos

1. Abre `ejercicio/inicio.ts` y borra la línea `// @ts-nocheck` (la primera del archivo).
2. Descomenta la línea del `TODO` de la parte (a) y completa el tipo `EstadoPeticion` con los tres literales de string: `"cargando"`, `"exito"` y `"error"`.
3. Prueba que TypeScript rechaza valores fuera de la unión: añade temporalmente `const prueba: EstadoPeticion = "enviando"` y comprueba que se subraya en rojo. Bórrala después.
4. Implementa `mensajePorEstado(estado: EstadoPeticion): string` — usa `switch` o `if / else if / else` y devuelve un string **distinto** para cada uno de los tres estados.
5. Implementa `procesarEntrada(entrada: string | number): string` — si `entrada` es `string`, devuelve el texto en MAYÚSCULAS; si es `number`, devuelve el número con 2 decimales como string.
6. Comprueba los tipos (desde la raíz del proyecto):
   ```
   npx tsc --noEmit
   ```
7. Ejecuta el archivo y observa la salida:
   ```
   npx tsx clase-2-uniones/ejercicio/inicio.ts
   ```

## Pistas progresivas 💡

<details>
<summary>💡 Pista 1 — un empujón suave</summary>

Un tipo literal limita un valor a una palabra exacta. Una unión de literales limita el valor a uno de varios posibles. TypeScript puede comprobar en tiempo de compilación si te sales de ese conjunto.

Para el narrowing, recuerda que TypeScript "mira" tus condiciones: si dentro de un `if` dices que `typeof x === "string"`, TypeScript ya sabe que en esa rama `x` es un `string` y te ofrece los métodos correspondientes.
</details>

<details>
<summary>💡 Pista 2 — más concreta</summary>

- El tipo de la parte (a) tiene la forma `type NombreTipo = "valor1" | "valor2" | "valor3"`.
- La función `mensajePorEstado` recibe exactamente ese tipo como parámetro. Un `switch (estado)` con un `case` por cada literal —y un `return` dentro de cada `case`— hace que TypeScript sepa que la función siempre devuelve un string, sin necesitar `default`.
- La función `procesarEntrada` recibe `string | number`. Dentro del `if (typeof entrada === "string")`, TypeScript sabe que `entrada` es `string` y te deja usar `.toUpperCase()`. En el `else`, sabe que es `number` y te deja usar `.toFixed(2)`.
</details>

<details>
<summary>💡 Pista 3 — casi te lo doy</summary>

Estructura del switch (rellena los strings tú):

```ts
switch (estado) {
  case "cargando": return "...";
  case "exito":    return "...";
  case "error":    return "...";
}
```

Estructura del narrowing:

```ts
if (typeof entrada === "string") {
  return entrada.???();   // método para mayúsculas
} else {
  return entrada.???(2);  // método para decimales fijos
}
```
</details>

## ✅ Sabes que terminaste cuando…

- [ ] El archivo `inicio.ts` **no** tiene `// @ts-nocheck` en la primera línea.
- [ ] `npx tsc --noEmit` pasa **sin ningún error**.
- [ ] `npx tsx clase-2-uniones/ejercicio/inicio.ts` imprime cuatro líneas: los mensajes de los dos estados que se prueban, `"HOLA"` para `procesarEntrada("hola")`, y `"42.00"` para `procesarEntrada(42)`.
- [ ] Cada rama de `mensajePorEstado` devuelve un string diferente (los tres estados tienen su propio mensaje).
- [ ] No usaste `any` en ningún lugar.
- [ ] Si escribes `const x: EstadoPeticion = "enviando"`, TypeScript lo subraya en rojo.

## ⚠️ Errores comunes

1. **"No veo ningún error aunque el código está incompleto"** — es que `// @ts-nocheck` sigue en la primera línea. Bórrala y vuelve a intentarlo.

2. **`Cannot find name 'EstadoPeticion'`** — el tipo todavía no existe. Completa la parte (a) antes de implementar la función de la parte (b).

3. **"La función no siempre devuelve un valor" (o TypeScript dice que puede devolver `undefined`)** — revisa que cada `case` del switch tiene su propio `return` con un string, y que cubres los tres literales. Si te falta uno, TypeScript detecta que hay un camino sin retorno.

4. **`Property 'toUpperCase' does not exist on type 'string | number'`** — estás llamando al método fuera del `if`. El narrowing solo funciona **dentro** de la rama donde hiciste la comprobación con `typeof`.

5. **`Type '"enviando"' is not assignable to type 'EstadoPeticion'`** — este error es bueno: significa que tu tipo unión funciona correctamente. Si lo ves en las llamadas `mensajePorEstado(...)` del final del archivo, comprueba que los strings que pasas son exactamente `"cargando"`, `"exito"` o `"error"` (sin tildes, en minúsculas).

## 🚀 Reto extra (opcional)

**Reto 1 — switch a prueba de olvidos:**
Añade al final del switch un `case` imposible que use el tipo `never` para que TypeScript te avise si algún día amplías `EstadoPeticion` y olvidas actualizar la función. Busca el patrón "exhaustive switch never TypeScript" para ver cómo funciona — no requiere nada que no hayas visto en clase.

**Reto 2 — un tercer tipo en el narrowing:**
Amplía `procesarEntrada` para que también acepte `boolean` (cambia la firma a `string | number | boolean`) y devuelva `"sí"` o `"no"` según su valor. Necesitarás un `else if (typeof entrada === "boolean")` adicional.
