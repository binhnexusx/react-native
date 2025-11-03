import { Provider as PaperProvider } from "react-native-paper";
import DanhBaApp from "../app-example/components/common/DanhBaApp";
export default function Index() {
  return (
    <PaperProvider>
      <DanhBaApp />
    </PaperProvider>
  );
}
