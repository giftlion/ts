import z from "zod";

const schema = z.object({
  name: z.string(),
  age: z.number(),
  email: z.string()
})

const validate = schema.safeParse({
  name: "sadsfsa"
})

validate.error?.flatten()

type S = z.infer<typeof schema>

type Infer<Schema extends z.ZodSchema> = z.infer<Schema>

type TestSchema1 = Infer<typeof schema>
type TestSchema2 = typeof validate.error.flatten
type TestSchema3 = TestSchema2[""]

