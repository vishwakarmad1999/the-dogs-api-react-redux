import { useState } from "react";
import { useFetchBreedsQuery } from "./features/dogs/dogsApiSlice";

export default function App() {
  const [limit, setLimit] = useState(5);
  const { data = [] } = useFetchBreedsQuery(limit);

  return (
    <>
      <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
        <option value="5">5</option>
        <option value="10">10</option>
        <option value="15">15</option>
        <option value="20">20</option>
      </select>

      <p>Number of breeds: {data.length}</p>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {data.map((dog) => (
            <tr key={dog.id}>
              <td>{dog.name}</td>
              <td>
                <img src={dog.image.url} style={{ width: 200 }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
