// Build a todo list — display tasks from an array of objects



export default function Profile()
{
    const tasks = [
        { id: 1, studentname: "Gowthami", grade: 80 },
        { id: 2, studentname: "Vineela", grade: 70 },
        { id: 3, studentname: "Somu", grade: 50 }
      ];

    return(
        <div>
            <ul>
                {
                tasks
                .filter((value)=>(value.grade>60))
                .map((value)=>(<li key={value.id}>
                    {value.studentname}-{value.grade}</li>))
                }
            </ul>
        </div>
    )
}

// {
//     tasks
//       .filter((value) => value.grade > 60)
//       .map((value) => (
//         <li key={value.id}>
//           {value.studentname} - {value.grade}
//         </li>
//       ))
//   }