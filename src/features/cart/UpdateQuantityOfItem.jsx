import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
import { decrementCartItem, incrementCartItem } from "./cartSlice";

function UpdateQuantityOfItem({ pizzaId, currentQuantity }) {
  const dispatch = useDispatch();
  return (
    <div className="flex items-center gap-1 md:gap-2">
      <Button type="round" onClick={() => dispatch(decrementCartItem(pizzaId))}>
        -
      </Button>
      <span className="text-sm font-medium">{currentQuantity}</span>
      <Button type="round" onClick={() => dispatch(incrementCartItem(pizzaId))}>
        +
      </Button>
    </div>
  );
}

export default UpdateQuantityOfItem;
