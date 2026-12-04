// Finish the routing guidance article that the install left incomplete (Module 6 step 10).
// On some instances the install brings the article "HR routing guidance" but not its knowledge
// base "Lab HR routing", although the seed has both in src/, and leaves out what the form fills in
// itself: the article's type, number, published date and author, and its "latest" flag.
// This makes the knowledge base at the sys_id the article already names, so a later install
// still matches it, and fills only the fields that are empty. It never changes the article's text.
// Run it as a background script on your instance, in the global scope.
if (gs.getCurrentScopeName() != 'rhino.global') throw new Error('STOP: set the scope picker above the script to global, then run it again.');
(function () {
    var art = new GlideRecord('kb_knowledge');
    art.addQuery('short_description', 'HR routing guidance');
    art.orderByDesc('sys_updated_on');
    art.query();
    if (!art.next()) {
        gs.info('STOP: no "HR routing guidance" article. The seed isn\'t installed: use the box "No routing rules, or no article".');
        return;
    }
    var admin = new GlideRecord('sys_user');
    admin.get('user_name', 'admin');

    var kbId = art.getValue('kb_knowledge_base');
    var kb = new GlideRecord('kb_knowledge_base');
    if (!kbId) {
        gs.info('STOP: the article names no knowledge base. The seed must create "Lab HR routing" in src/ and point the article at it.');
        return;
    }
    if (kb.get(kbId)) {
        gs.info('Knowledge base: already there, "' + kb.getValue('title') + '".');
    } else {
        kb.initialize();
        kb.setNewGuidValue(kbId);
        kb.setValue('title', 'Lab HR routing');
        kb.setValue('owner', admin.getUniqueValue());
        kb.setValue('active', true);
        if (!kb.insert()) {
            gs.info('STOP: the knowledge base could not be made: ' + kb.getLastErrorMessage() + ' Tell your instructor.');
            return;
        }
        gs.info('Knowledge base: made "Lab HR routing".');
    }

    if (!art.getValue('article_type')) art.setValue('article_type', 'text');
    if (!art.getValue('number')) art.setValue('number', new NumberManager('kb_knowledge').getNextObjNumberPadded());
    if (!art.getValue('published')) art.setValue('published', new GlideDate().getValue());
    if (!art.getValue('author')) art.setValue('author', admin.getUniqueValue());
    art.setValue('latest', true);
    art.setWorkflow(false); // only these fields: no publishing flow, no new version
    art.update();
    gs.info('Article: ' + art.getValue('number') + ', in "' + art.kb_knowledge_base.getDisplayValue() + '", ' + art.getValue('workflow_state') + '. Done.');
})();
