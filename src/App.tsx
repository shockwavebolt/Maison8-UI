import { Button } from "./components/Button/Button";
import { PageContainer } from "./components/PageContainer";
import { CloseIcon } from "./icons";
import {IconButton} from "./components/IconButton/IconButton";

export default function App() {
  return (
    <>
      <PageContainer
        as="header"
        className="py-4 border-b border-border-divider"
      >
        <p className="font-display text-2xl">G-Bliss</p>
      </PageContainer>
      <PageContainer className="py-12">
        <Button>Add to cart</Button>
        <IconButton aria-label="Close" icon={CloseIcon} />
      </PageContainer>
    </>
  );
}
