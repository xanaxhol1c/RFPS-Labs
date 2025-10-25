import "../App.css";

export default function TableSection() {
  return (
    <article id="table">
      <h2>Кількість описаних видів тварин</h2>
      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th colSpan="5">Різноманіття тваринного світу</th>
          </tr>
          <tr className="table-labels">
            <th>Група</th>
            <th>Зображення</th>
            <th>Підгрупа</th>
            <th colSpan="2">Кількість описаних видів</th>
          </tr>
        </thead>
        <tbody>
          {/* Хребетні */}
          <tr>
            <td rowSpan="5">Хребетні</td>
            <td>
              <img src="assets/index/carrasium.jpg" alt="Риби" width="128" />
            </td>
            <td>Риби</td>
            <td colSpan="2">32 900</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/amphibian.jpg" alt="Амфібії" width="128" />
            </td>
            <td>Амфібії</td>
            <td colSpan="2">7 302</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/turtles.jpg" alt="Рептилії" width="128" />
            </td>
            <td>Рептилії</td>
            <td colSpan="2">10 038</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/birds.jpg" alt="Птахи" width="128" />
            </td>
            <td>Птахи</td>
            <td colSpan="2">10 425</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/mammals.png" alt="Ссавці" width="128" />
            </td>
            <td>Ссавці</td>
            <td colSpan="2">5 513</td>
          </tr>
          <tr>
            <td colSpan="3" style={{ textAlign: "right" }}>
              <b>Разом (Хребетні):</b>
            </td>
            <td colSpan="2">66 178</td>
          </tr>

          {/* Безхребетні */}
          <tr>
            <td rowSpan="8">Безхребетні</td>
            <td>
              <img src="assets/index/bugs.jpg" alt="Комахи" width="128" />
            </td>
            <td>Комахи</td>
            <td colSpan="2">1 000 000</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/snails.jpg" alt="Молюски" width="128" />
            </td>
            <td>Молюски</td>
            <td colSpan="2">85 000</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/crabs.jpg" alt="Ракоподібні" width="128" />
            </td>
            <td>Ракоподібні</td>
            <td colSpan="2">47 000</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/corrals.jpg" alt="Корали" width="128" />
            </td>
            <td>Корали</td>
            <td colSpan="2">2 000</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/spiders.png" alt="Павукоподібні" width="128" />
            </td>
            <td>Павукоподібні</td>
            <td colSpan="2">102 248</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/worms.jpg" alt="Первиннотрахейні" width="128" />
            </td>
            <td>Первиннотрахейні</td>
            <td colSpan="2">165</td>
          </tr>
          <tr>
            <td>
              <img src="assets/index/swordtails.jpg" alt="Мечохвости" width="128" />
            </td>
            <td>Мечохвости</td>
            <td colSpan="2">4</td>
          </tr>
          <tr>
            <td colSpan="2">Інші</td>
            <td>68 658</td>
          </tr>
          <tr>
            <td colSpan="3" style={{ textAlign: "right" }}>
              <b>Разом (Безхребетні):</b>
            </td>
            <td colSpan="2">1 305 075</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="5">
              <b>Разом усіх описаних видів:</b> 1 371 253
            </td>
          </tr>
        </tfoot>
      </table>
    </article>
  );
}
