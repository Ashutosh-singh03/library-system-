

export const getProfile=async(req ,res )=>{

    const imageUrl=`${req.protocol}://${req.get("host")}/public/profile/download.jpg`;

     res.json({
    success: true,
    imageUrl
  });
}

export const getHippo=async(req ,res )=>{

    const imageUrl=`${req.protocol}://${req.get("host")}/public/profile/hippo.jpg`;

     res.json({
    success: true,
    imageUrl
  });
}