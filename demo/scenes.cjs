module.exports = [{
  name: 'Classroom',
  url: 'https://clear-the-clutter-ten.vercel.app',
  session: 'lesson',
  vo: 'Keep your eyes on the plus. Hide the neighbors, restore them and change their spacing.',
  actions: [
    {type:'waitFor',sel:'#toggle'},
    {type:'wait',ms:8900},
    {type:'click',sel:'#toggle'},
    {type:'wait',ms:4800},
    {type:'click',sel:'#toggle'},
    {type:'wait',ms:3700},
    {type:'click',sel:'[data-gap="wide"]'},
    {type:'wait',ms:4400},
    {type:'click',sel:'#science'},
    {type:'wait',ms:5200},
    {type:'click',sel:'dialog button'},
    {type:'wait',ms:1400},
    {type:'click',sel:'#reset'},
    {type:'wait',ms:3600}
  ]
}]
