export default function QuestionTable({ questions }) {

  return (

    <div className="rounded-3xl bg-slate-900 p-8">

      <h2 className="text-2xl font-bold">
        Question Analysis
      </h2>

      <div className="mt-8 overflow-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-slate-700">

              <th className="p-4 text-left">Question</th>

              <th className="p-4 text-center">Score</th>

              <th className="p-4">Feedback</th>

            </tr>

          </thead>

          <tbody>

            {questions.map((q, index) => (

              <tr
                key={index}
                className="border-b border-slate-800"
              >

                <td className="p-4">

                  {q.question}

                </td>

                <td className="text-center font-bold text-cyan-400">

                  {q.score}%

                </td>

                <td className="p-4 text-slate-300">

                  {q.feedback}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}