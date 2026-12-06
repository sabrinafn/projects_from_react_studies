import Input from "./Input.jsx"
import { useRef } from "react"
import Modal from "./Modal.jsx"
import { UserContext } from "../store/context";
import { useContext } from "react";
import Button from "./Button.jsx"

export default function NewProject() {
    const { onCreateProject, onCancelNewProjectForm } = useContext(UserContext)
    const title = useRef()
    const description = useRef()
    const dueDate = useRef()
    const modal = useRef()

    function handleSave() {
        const enteredTitle = title.current.value
        const enteredDescription = description.current.value
        const enteredDueDate = dueDate.current.value

        if (enteredTitle.trim() === '' ||
            enteredDescription.trim() === '' ||
            enteredDueDate.trim() === '') {

            modal.current.showModal()
            return
        }

        onCreateProject({
            title: enteredTitle,
            description: enteredDescription,
            dueDate: enteredDueDate
        })
    }

    return (
        <>
            <Modal
                ref={modal}
                buttonCaption='Okay'>
                <h2
                    className='text-xl font-bold text-stone-800 my-4'
                >Invalid input</h2>
                <p
                    className='text-stone-600 mb-4'
                >Oops... It looks like you forgot to enter a value</p>
                <p
                    className='text-stone-600 mb-4'
                >Please, make sure you provide a valid value for every input field.</p>
            </Modal>
            <div className="w-[35rem] mt-16">
                <menu className="flex items-center justify-end gap-4 my-4">
                    <li>
                        <Button
                            variant="secondary"
                            onClick={onCancelNewProjectForm}>
                            Cancel
                        </Button>
                    </li>
                    <li>
                        <Button
                            variant="primary"
                            onClick={handleSave}
                        >Save</Button>
                    </li>
                </menu>
                <div>
                    <Input ref={title} label="Title" />
                    <Input ref={description} label="Description" textarea />
                    <Input ref={dueDate} type='date' label="Due Date" />
                </div>
            </div>
        </>
    )
}