import Contact from "../Contact/Contact";
import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../../../redux/contactsSlice";
import { useState, useEffect } from "react";

function ContactList() {
  const dispatch = useDispatch();
  const personList = useSelector((state) => state.contact.items);
  const name = useSelector((state) => state.filter.filters.name);
  const [personListFilter, setpersonListFilter] = useState(personList);

  useEffect(() => {
    setpersonListFilter(personList);
  }, [personList]);

  useEffect(() => {
    setpersonListFilter(
      personList.filter((person) => person.name.toLowerCase().includes(name))
    );
  }, [name]);

  const listItems = personListFilter.map((person) => (
    <Contact
      key={person.id}
      id={person.id}
      name={person.name}
      number={person.number}
      onDeleteItem={() => dispatch(deleteContact(person.id))}
    />
  ));
  return <ul>{listItems}</ul>;
}

export default ContactList;
