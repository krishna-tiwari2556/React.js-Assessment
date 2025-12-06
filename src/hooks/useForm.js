import { useState } from 'react';

export default function useForm(initial){
  const [vals, setVals] = useState(initial);
  const onChange = (e) => {
    const { name, value } = e.target;
    setVals(v => ({...v, [name]: value}));
  };
  return [vals, onChange, setVals];
}
