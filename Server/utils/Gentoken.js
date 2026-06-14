
import jwt from 'jsonwebtoken';

export default function generateToken(userid){
  let token;
  if(userid){
    token=jwt.sign({id:userid},process.env.JWT_SECRET,{
      expiresIn:"30d"
    })
  }
  return token;
}
