import { Button } from "./components/Button/Button";
import { PageContainer } from "./components/PageContainer";
import {
  CloseIcon,
  FilterIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  ShopIcon,
  TrashIcon,
} from "./icons";
import { IconButton } from "./components/IconButton/IconButton";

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
        <div className="flex flex-col gap-10">
          <Button>Add to cart</Button>

          <div className="flex gap-4">
            <IconButton aria-label="Close" icon={CloseIcon} />
            <IconButton aria-label="Shop" icon={ShopIcon} />
            <IconButton aria-label="Trash" icon={TrashIcon} />
            <IconButton aria-label="Filter" icon={FilterIcon} />
            <IconButton aria-label="Search" icon={SearchIcon} />
            <IconButton aria-label="Plus" icon={PlusIcon} />
            <IconButton aria-label="Minus" icon={MinusIcon} />
          </div>
        </div>
      </PageContainer>
    </>
  );
}
