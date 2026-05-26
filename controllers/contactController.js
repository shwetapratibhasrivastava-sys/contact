import Contact from "../models/contactModel.js";

export const createContact=async(req,res)=>{
try {
    const{name,email,phone,message}=req.body
    if(!name||!email||!phone||!message){
        return res.json({
            message:"All fields are required"
        })
    }

    const enquiry=await Contact.findOne({email})
    if(enquiry){
      return res.json({
        message:"You already contacted us.Soon we'll reach to you...."
      })
    }

    const contact=await Contact.create({name,email,phone,message})
    res.json({
        message:"Contact form submitted successfully",
        data:contact
    })
} catch (error) {
    res.json({
        message:error.message
    })
}
}



export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find()
    res.json({
       message:"Contact fetched successfully",
      data: contacts
     
    });

  } catch (error) {
    res.json({
      message: error.message,
    });
  }
};



export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.json({
        message: "Contact not found",
      });
    }

    res.json({
      message: "Contact deleted"
     });

  } catch (error) {
    res.json({
      message: error.message
    });
  }
};