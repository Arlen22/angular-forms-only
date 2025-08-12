import { FormControl, FormArray, FormGroup, AbstractControl } from ".";
import { removeListItem } from "../core";

class TestArray extends FormArray implements FormControl {
  defaultValue!: never;
}

class TestGroup extends FormGroup implements FormControl {
  defaultValue!: never;
}

const testArray: FormControl = new TestArray([]);
const testGroup: FormControl = new TestGroup({});