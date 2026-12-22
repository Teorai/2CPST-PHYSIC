$path='src/App.tsx'
$t=[IO.File]::ReadAllText($path)
# Fix resource tab buttons: make View Sheet open the resource too (not link to chapter/quiz), ensure labels visible
$old = "                    <span className=""resource-actions""><button type=""button"" className=""button button-primary"" onClick={openPdf}>{language === 'ar' ? 'فتح PDF' : language === 'en' ? 'Open PDF' : 'Ouvrir le PDF'}</button><Link className=""button button-quiet"" to={`/m/${moduleId}/courses/${item.chapterId}`}>{language === 'ar' ? 'عرض الورقة' : language === 'en' ? 'View Sheet' : 'Voir la fiche'}</Link></span>"
if($t.Contains($old)){ 'FOUND1' } else { 'MISS1' }
