export const HOI_THOAI_QUERY_KEY = 'hoiThoai';

export function tinNhanQueryKey(hoiThoaiId) {
  return [HOI_THOAI_QUERY_KEY, Number(hoiThoaiId), 'tinNhan'];
}

export function themTinNhanVaoCache(queryClient, hoiThoaiId, tinNhan) {
  queryClient.setQueryData(tinNhanQueryKey(hoiThoaiId), (old) => {
    const content = old?.data?.content;
    if (!Array.isArray(content) || content.some((item) => item.id === tinNhan.id)) {
      return old;
    }
    return { ...old, data: { ...old.data, content: [tinNhan, ...content] } };
  });
}
