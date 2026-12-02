const mediaExtension = /\.(?:avif|bmp|gif|heic|heif|ico|jpe?g|jxl|png|svg|tiff?|webp|avi|m4v|mkv|mov|mp4|mpeg|mpg|ogv|webm|wmv)$/i;

export function mediaTitle(title: string): string {
  return title.replace(mediaExtension, '');
}
