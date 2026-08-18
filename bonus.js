// Input: strs = ["flower","flow","flight"]
// Output: "fl"


/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let Prefix="";
    if(strs.length!=0){
         
         
       for(let i=0;i<strs[0].length;i++){

        let firstLetter=strs[0][i]

        for(let j=1;j<strs.length;j++){
            if(strs[j][i]!==firstLetter){
               
                  return Prefix
              
             
               
            }
        }

        Prefix+=firstLetter;
       
          
    
      

    }
      return Prefix;

}
}

console.log(longestCommonPrefix(["flowers","flow","flight"]))