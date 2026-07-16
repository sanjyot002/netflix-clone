import seriesData from "../api/seriesData.json";
import { Lists } from "./Lists";
const NetfixSeries = () => {
  //const name = "Taskaree-  The Smuggler's Web";

  // let age = 19;
  // const canWatch = () => {
  //   if (age >= 18) return "Watch Now";
  //   return "Not Avaliable";
  // };

  return (
    <ul>
      {seriesData.map((CurElm) => ( <Lists key={CurElm.id} CurElm={CurElm} />
      ))}
    </ul>
  );
};

// default export
export default NetfixSeries;

export const Header = () => {
  return <h1>Welcome to Netfix World</h1>;
};
export const Footer = () => {
  return <h2>Copyright@2026</h2>;
};
