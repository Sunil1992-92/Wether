

export function useSearch(searchString,data){

    const filteredData=data.filter(item=>
      item.toLowerCase().includes(searchString.toLowerCase())  )

      return filteredData;
}


export function useSort(data){

  const sortedData=[...data].sort()

  return sortedData;
}
