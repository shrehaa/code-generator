import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

export async function POST(req: Request) {
  try {
    const { input, language } = await req.json();

    const llm = new ChatOpenAI({
      model: "gpt-4o-mini",
      temperature: 0, //higher temperature = more creative but less accurate results, we want accuracy here
    });

    const parser = new StringOutputParser(); //needed to return only content part of the response, without metadata

    const codePrompt = PromptTemplate.fromTemplate(`
You are a senior developer.

Write a COMPLETE and CORRECT {language} function.

Requirements:
- Fully solve: {task}
- Must be syntactically correct
- Must include full loop/logic
- Must be runnable without errors
- No explanation, only code
`);

    const testPrompt = PromptTemplate.fromTemplate(`
You are a senior QA engineer.

Write a proper test for the following {language} function.

Requirements:
- Use assertions
- Cover at least 1 real case
- No explanation, only code

Code:
{code}
`);

    const chain = codePrompt
      .pipe(llm)
      .pipe(parser)
      .pipe(async (code: string) => {
        const test = await testPrompt.pipe(llm).pipe(parser).invoke({ //.pipe => take output of previous prompt as input for the next one
          language,  //invoke => actually runs the chain with the given input
          code,
        });

        return {
          code: code.trim(),
          test: test.trim(),
        };
      });

    const result = await chain.invoke({
      language,
      task: input,
    });

    return Response.json(result);
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}
