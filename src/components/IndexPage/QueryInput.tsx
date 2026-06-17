import { FormControl, TextField } from "@mui/material";
import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { api } from '../../utils/api';
import { FormInput } from "~/utils/types";



export default function QueryInput () {
    const { register, handleSubmit } = useForm<FormInput>()
    const  [interest, setInterest]  = useState('')
    
    const data = api.openai.getTravels.useQuery({ interest });
    
    const onSubmit: SubmitHandler<FormInput> = ({ queryText }) => {
        console.log(queryText)
        setInterest(queryText)
        console.log('QUERY INPUT', data)
    }

    return ( 
        <form onSubmit={handleSubmit(onSubmit)} >
            <FormControl fullWidth >
                <textarea

                    rows={4}
                    className=''
                    {...register('queryText')}
                    // fullWidth
                    // label='Parallax' 
                    // id='parallax'
                    // value={parallax?.value}
                    // size='small'
                    // fullWidth
                    // error={parallax?.error}
                    // aria-errormessage={parallax?.errorMessage}
                    // helperText={parallax?.errorMessage}
                    // onChange={(e) => onChangeHandler(e, UPDATE_PARALLAX)}
                    // select
                />
                <input type='submit' name='Submit' className='text-white' />
            </FormControl>
        </form>
    );
};