        const supplies = [
          'Laptop', 
          'Notebook', 
          'Textbook', 
          'Pencil', 
          'Highlighter']

        export default function Supplies() {
          return (
            <section className="card">
              <h2>Supplies Needed</h2>
              <ul>
                {supplies.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )
        }
        