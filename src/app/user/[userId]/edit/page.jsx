import { updateUser } from '@/app/lib/actions';
import { getUsersById } from '@/app/lib/data';
import { Button, Input, Label, Modal, TextField } from '@heroui/react';

import React from 'react';

const EditPage = async({params}) => {
    const {userId}= await params
    const user =await getUsersById(userId)
   
    // console.log('user data', user)

    const updateUserWrapper =async (formData)=>{

        'use server';

        const data=await updateUser(userId, formData)

        
    }
    return (
        <div>
            <h2>Editing Page: {user.name} </h2>

            <div className='container mx-auto'>
                 <form  action={updateUserWrapper} className="flex flex-col gap-4">
                                  <TextField defaultValue={user?.name} className="w-full" name="name" type="text">
                                    <Label>Name</Label>
                                    <Input placeholder="Enter your name" />
                                  </TextField>
                                  <TextField defaultValue={user?.email} className="w-full" name="email" type="email">
                                    <Label>Email</Label>
                                    <Input placeholder="Enter your email" />
                                  </TextField>
                                  <TextField defaultValue={user?.role} className="w-full" name="role" type="text">
                                    <Label>Role</Label>
                                    <Input placeholder="Enter your phone number" />
                                  </TextField>
                                   <Modal.Footer>
                              <Button slot="close" variant="secondary">
                                Cancel
                              </Button>
                              <Button type='submit' slot="close">Update User</Button>
                            </Modal.Footer>
                               
                                </form>
            </div>
        </div>
    );
};

export default EditPage;